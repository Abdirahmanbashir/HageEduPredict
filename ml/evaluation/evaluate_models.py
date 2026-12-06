
import os
import joblib
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.model_selection import cross_validate
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

# 1. Load test and training datasets
X_train = pd.read_csv("data/processed/X_train.csv")
X_test = pd.read_csv("data/processed/X_test.csv")

y_train = pd.read_csv("data/processed/y_train.csv").squeeze()
y_test = pd.read_csv("data/processed/y_test.csv").squeeze()

# 2. Load trained models
model_names = [
    "linear_regression",
    "random_forest",
    "gradient_boosting"
]

models = {}

for name in model_names:
    path = f"ml/saved_models/{name}.joblib"
    models[name] = joblib.load(path)

# 3. Create output directory
os.makedirs("docs/figures", exist_ok=True)

test_results = []
cv_results = []

# 4. Evaluate each model
for name, model in models.items():

    print(f"\n========== {name.upper()} ==========")

    # Test-set predictions
    predictions = model.predict(X_test)

    mae = mean_absolute_error(y_test, predictions)
    rmse = mean_squared_error(y_test, predictions) ** 0.5
    r2 = r2_score(y_test, predictions)

    print("\nTEST SET PERFORMANCE")
    print(f"MAE:  {mae:.3f}")
    print(f"RMSE: {rmse:.3f}")
    print(f"R2:   {r2:.3f}")

    test_results.append({
        "Model": name,
        "MAE": mae,
        "RMSE": rmse,
        "R2": r2
    })

    # Save actual and predicted grades
    prediction_df = pd.DataFrame({
        "Actual_G3": y_test,
        "Predicted_G3": predictions,
        "Prediction_Error": y_test - predictions
    })

    prediction_df.to_csv(
        f"ml/evaluation/{name}_predictions.csv",
        index=False
    )

    # Actual vs predicted plot
    plt.figure(figsize=(7, 5))
    plt.scatter(y_test, predictions, alpha=0.65)
    plt.plot([0, 20], [0, 20], "r--")
    plt.xlabel("Actual Final Grade (G3)")
    plt.ylabel("Predicted Final Grade")
    plt.title(f"Actual vs Predicted: {name}")
    plt.xlim(0, 20)
    plt.ylim(0, 20)
    plt.tight_layout()
    plt.savefig(
        f"docs/figures/{name}_actual_vs_predicted.png"
    )
    plt.close()

    # Residual plot
    residuals = y_test - predictions

    plt.figure(figsize=(7, 5))
    plt.scatter(predictions, residuals, alpha=0.65)
    plt.axhline(y=0, color="red", linestyle="--")
    plt.xlabel("Predicted Final Grade")
    plt.ylabel("Prediction Error (Actual - Predicted)")
    plt.title(f"Residual Plot: {name}")
    plt.tight_layout()
    plt.savefig(
        f"docs/figures/{name}_residuals.png"
    )
    plt.close()

    # 5-fold cross-validation on training data only
    scores = cross_validate(
        model,
        X_train,
        y_train,
        cv=5,
        scoring={
            "mae": "neg_mean_absolute_error",
            "rmse": "neg_root_mean_squared_error",
            "r2": "r2"
        },
        n_jobs=-1
    )

    cv_mae = -scores["test_mae"].mean()
    cv_rmse = -scores["test_rmse"].mean()
    cv_r2 = scores["test_r2"].mean()

    print("\n5-FOLD CROSS-VALIDATION")
    print(f"Mean MAE:  {cv_mae:.3f}")
    print(f"Mean RMSE: {cv_rmse:.3f}")
    print(f"Mean R2:   {cv_r2:.3f}")

    cv_results.append({
        "Model": name,
        "CV_MAE": cv_mae,
        "CV_RMSE": cv_rmse,
        "CV_R2": cv_r2
    })

# 5. Save test-set comparison
test_df = pd.DataFrame(test_results)
test_df = test_df.sort_values("MAE")
test_df.to_csv(
    "ml/evaluation/test_set_results.csv",
    index=False
)

# 6. Save cross-validation comparison
cv_df = pd.DataFrame(cv_results)
cv_df = cv_df.sort_values("CV_MAE")
cv_df.to_csv(
    "ml/evaluation/cross_validation_results.csv",
    index=False
)

print("\n========== FINAL TEST COMPARISON ==========")
print(test_df.to_string(index=False))

print("\n========== CROSS-VALIDATION COMPARISON ==========")
print(cv_df.to_string(index=False))

print("\nEvaluation completed successfully.")
print("Results saved in ml/evaluation/")
print("Plots saved in docs/figures/")
