
import joblib
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split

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

# 1. Configuration
THRESHOLD = 0.40

# 2. Load original dataset
df = pd.read_csv("data/raw/student-por.csv", sep=";")

# 3. Recreate the classification target
X = df.drop(columns=["G1", "G2", "G3"])
y = (df["G3"] < 10).astype(int)

# 4. Recreate the same stratified split used during classification training
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("Test dataset shape:", X_test.shape)
print("\nClassification test labels:")
print(y_test.value_counts())

# 5. Load trained Logistic Regression classifier
model = joblib.load(
    "ml/saved_models/logistic_regression_classifier.joblib"
)

# 6. Generate risk probabilities
probabilities = model.predict_proba(X_test)[:, 1]

# 7. Apply selected threshold
predictions = (probabilities >= THRESHOLD).astype(int)

# 8. Calculate metrics
accuracy = accuracy_score(y_test, predictions)
precision = precision_score(y_test, predictions, zero_division=0)
recall = recall_score(y_test, predictions, zero_division=0)
f1 = f1_score(y_test, predictions, zero_division=0)
auc = roc_auc_score(y_test, probabilities)

print("\n========== FINAL CLASSIFIER EVALUATION ==========")
print("Selected threshold:", THRESHOLD)
print(f"Accuracy:  {accuracy:.3f}")
print(f"Precision: {precision:.3f}")
print(f"Recall:    {recall:.3f}")
print(f"F1-score:  {f1:.3f}")
print(f"ROC-AUC:   {auc:.3f}")

print("\nClassification Report:")
print(classification_report(
    y_test,
    predictions,
    labels=[0, 1],
    target_names=["Not at risk", "At risk"],
    zero_division=0
))

# 9. Save predictions
prediction_df = pd.DataFrame({
    "Actual_Risk": y_test.to_numpy(),
    "Predicted_Risk": predictions,
    "Risk_Probability": probabilities
})

prediction_df.to_csv(
    "ml/evaluation/final_classifier_predictions.csv",
    index=False
)

# 10. Save confusion matrix
cm = confusion_matrix(y_test, predictions, labels=[0, 1])

display = ConfusionMatrixDisplay(
    confusion_matrix=cm,
    display_labels=["Not at risk", "At risk"]
)

display.plot()
plt.title(f"Final Classifier - Threshold {THRESHOLD}")
plt.tight_layout()
plt.savefig(
    "docs/figures/final_classifier_confusion_matrix.png"
)
plt.close()

print("\nFinal classifier evaluation completed successfully.")
