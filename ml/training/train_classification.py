
import os
import joblib
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split, StratifiedKFold, cross_validate
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer

from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    classification_report,
    confusion_matrix,
    ConfusionMatrixDisplay
)

# 1. Load original dataset
df = pd.read_csv("data/raw/student-por.csv", sep=";")

# 2. Define classification target
# 1 = At risk, 0 = Not at risk
y = (df["G3"] < 10).astype(int)

# Exclude G1, G2 and G3 to prevent grade leakage
X = df.drop(columns=["G1", "G2", "G3"])

print("Dataset shape:", X.shape)
print("\nClass distribution:")
print(y.value_counts())
print("\nAt-risk percentage:", round(y.mean() * 100, 2), "%")

# 3. Split data with stratification
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# 4. Identify feature types
categorical_features = X_train.select_dtypes(
    include=["object", "str"]
).columns.tolist()

numerical_features = X_train.select_dtypes(
    include=["number"]
).columns.tolist()

# 5. Build preprocessing pipelines
numeric_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler())
])

categorical_pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("encoder", OneHotEncoder(handle_unknown="ignore"))
])

preprocessor = ColumnTransformer([
    ("numeric", numeric_pipeline, numerical_features),
    ("categorical", categorical_pipeline, categorical_features)
])

# 6. Define classifiers
models = {
    "Logistic Regression": LogisticRegression(
        max_iter=2000,
        class_weight="balanced",
        random_state=42
    ),

    "Random Forest": RandomForestClassifier(
        n_estimators=300,
        class_weight="balanced",
        random_state=42
    ),

    "Gradient Boosting": GradientBoostingClassifier(
        n_estimators=100,
        learning_rate=0.05,
        max_depth=2,
        random_state=42
    )
}

os.makedirs("ml/saved_models", exist_ok=True)
os.makedirs("ml/evaluation", exist_ok=True)
os.makedirs("docs/figures", exist_ok=True)

results = []
cv_results = []

# 7. Train and evaluate classifiers
for name, classifier in models.items():

    print(f"\n========== {name.upper()} ==========")

    pipeline = Pipeline([
        ("preprocessor", preprocessor),
        ("model", classifier)
    ])

    pipeline.fit(X_train, y_train)

    predictions = pipeline.predict(X_test)
    probabilities = pipeline.predict_proba(X_test)[:, 1]

    # Test-set metrics
    accuracy = accuracy_score(y_test, predictions)
    precision = precision_score(
        y_test, predictions, zero_division=0
    )
    recall = recall_score(
        y_test, predictions, zero_division=0
    )
    f1 = f1_score(
        y_test, predictions, zero_division=0
    )
    auc = roc_auc_score(y_test, probabilities)

    print(f"Accuracy:  {accuracy:.3f}")
    print(f"Precision: {precision:.3f}")
    print(f"Recall:    {recall:.3f}")
    print(f"F1-score:  {f1:.3f}")
    print(f"ROC-AUC:   {auc:.3f}")

    print("\nClassification Report:")
    print(classification_report(
        y_test,
        predictions,
        target_names=["Not at risk", "At risk"],
        zero_division=0
    ))

    results.append({
        "Model": name,
        "Accuracy": accuracy,
        "Precision": precision,
        "Recall": recall,
        "F1": f1,
        "ROC_AUC": auc
    })

    # Save model
    filename = name.lower().replace(" ", "_")
    joblib.dump(
        pipeline,
        f"ml/saved_models/{filename}_classifier.joblib"
    )

    # Save predictions
    prediction_df = pd.DataFrame({
        "Actual_Risk": y_test,
        "Predicted_Risk": predictions,
        "Risk_Probability": probabilities
    })

    prediction_df.to_csv(
        f"ml/evaluation/{filename}_classification_predictions.csv",
        index=False
    )

    # Save confusion matrix plot
    cm = confusion_matrix(y_test, predictions)

    display = ConfusionMatrixDisplay(
        confusion_matrix=cm,
        display_labels=["Not at risk", "At risk"]
    )

    display.plot()
    plt.title(f"Confusion Matrix: {name}")
    plt.tight_layout()
    plt.savefig(
        f"docs/figures/{filename}_confusion_matrix.png"
    )
    plt.close()

    # Stratified 5-fold cross-validation
    cv = StratifiedKFold(
        n_splits=5,
        shuffle=True,
        random_state=42
    )

    scores = cross_validate(
        pipeline,
        X_train,
        y_train,
        cv=cv,
        scoring={
            "precision": "precision",
            "recall": "recall",
            "f1": "f1",
            "roc_auc": "roc_auc"
        },
        n_jobs=-1
    )

    cv_results.append({
        "Model": name,
        "CV_Precision": scores["test_precision"].mean(),
        "CV_Recall": scores["test_recall"].mean(),
        "CV_F1": scores["test_f1"].mean(),
        "CV_ROC_AUC": scores["test_roc_auc"].mean()
    })

# 8. Save comparison results
results_df = pd.DataFrame(results)
results_df = results_df.sort_values("F1", ascending=False)

cv_df = pd.DataFrame(cv_results)
cv_df = cv_df.sort_values("CV_F1", ascending=False)

results_df.to_csv(
    "ml/evaluation/classification_results.csv",
    index=False
)

cv_df.to_csv(
    "ml/evaluation/classification_cv_results.csv",
    index=False
)

print("\n========== TEST SET COMPARISON ==========")
print(results_df.to_string(index=False))

print("\n========== CROSS-VALIDATION COMPARISON ==========")
print(cv_df.to_string(index=False))

print("\nClassification training completed successfully.")
