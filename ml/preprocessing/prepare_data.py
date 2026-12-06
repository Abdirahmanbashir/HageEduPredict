
import os
import pandas as pd

from sklearn.model_selection import train_test_split

# 1. Load dataset
df = pd.read_csv("data/raw/student-por.csv", sep=";")

# 2. Define target and features
TARGET = "G3"

# Exclude final grade and previous period grades
X = df.drop(columns=["G1", "G2", "G3"])
y = df[TARGET]

# 3. Identify feature types
categorical_features = X.select_dtypes(
    include=["object", "str"]
).columns.tolist()

numerical_features = X.select_dtypes(
    include=["int64", "float64"]
).columns.tolist()

# 4. Split data
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42
)

# 5. Create processed data directory
os.makedirs("data/processed", exist_ok=True)

# 6. Save datasets
X_train.to_csv("data/processed/X_train.csv", index=False)
X_test.to_csv("data/processed/X_test.csv", index=False)
y_train.to_csv("data/processed/y_train.csv", index=False)
y_test.to_csv("data/processed/y_test.csv", index=False)

# 7. Display results
print("========== DATA PREPARATION ==========")
print("Original dataset:", df.shape)
print("Number of features:", X.shape[1])
print("Categorical features:", len(categorical_features))
print("Numerical features:", len(numerical_features))
print("Training records:", len(X_train))
print("Testing records:", len(X_test))

print("\nCategorical columns:")
print(categorical_features)

print("\nNumerical columns:")
print(numerical_features)

print("\nData preparation completed successfully.")