
import pandas as pd
import numpy as np

# Load the Portuguese student performance dataset
DATA_PATH = "data/raw/student-por.csv"
df = pd.read_csv(DATA_PATH, sep=";")

# 1. Dataset overview
print("\n========== DATASET OVERVIEW ==========")
print("Dataset shape:", df.shape)

print("\nFirst five records:")
print(df.head())

# 2. Column information
print("\n========== COLUMN INFORMATION ==========")
df.info()

# 3. Statistical summary
print("\n========== STATISTICAL SUMMARY ==========")
print(df.describe())

# 4. Missing values
print("\n========== MISSING VALUES ==========")
print(df.isnull().sum())

# 5. Duplicate records
print("\n========== DUPLICATE RECORDS ==========")
print("Duplicates:", df.duplicated().sum())

# 6. Final grade analysis
print("\n========== FINAL GRADE ANALYSIS ==========")
print(df["G3"].describe())

print("\nFinal grade distribution:")
print(df["G3"].value_counts().sort_index())

# 7. Pass/fail distribution
df["pass"] = np.where(df["G3"] >= 10, "Pass", "Fail")

print("\n========== PASS/FAIL DISTRIBUTION ==========")
print(df["pass"].value_counts())

print("\n========== EDA COMPLETED ==========")
