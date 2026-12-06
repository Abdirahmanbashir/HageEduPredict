
import os
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Load dataset
df = pd.read_csv("data/raw/student-por.csv", sep=";")

# Create output directory
os.makedirs("docs/figures", exist_ok=True)

sns.set_theme(style="whitegrid")

# 1. Distribution of final grades
plt.figure(figsize=(9, 5))
sns.histplot(data=df, x="G3", bins=20, kde=True)
plt.title("Distribution of Students' Final Grades")
plt.xlabel("Final Grade (G3)")
plt.ylabel("Number of Students")
plt.savefig("docs/figures/grade_distribution.png",
            dpi=300, bbox_inches="tight")
plt.show()

# 2. Pass/fail distribution
df["status"] = df["G3"].apply(
    lambda grade: "Pass" if grade >= 10 else "Fail"
)

plt.figure(figsize=(7, 5))
sns.countplot(data=df, x="status")
plt.title("Student Pass/Fail Distribution")
plt.xlabel("Academic Status")
plt.ylabel("Number of Students")
plt.savefig("docs/figures/pass_fail_distribution.png",
            dpi=300, bbox_inches="tight")
plt.show()

# 3. Study time and final grades
plt.figure(figsize=(9, 5))
sns.boxplot(data=df, x="studytime", y="G3")
plt.title("Study Time vs Final Grade")
plt.xlabel("Weekly Study Time Category")
plt.ylabel("Final Grade (G3)")
plt.savefig("docs/figures/studytime_vs_grade.png",
            dpi=300, bbox_inches="tight")
plt.show()

# 4. Absences and final grades
plt.figure(figsize=(9, 5))
sns.scatterplot(data=df, x="absences", y="G3", alpha=0.6)
plt.title("School Absences vs Final Grade")
plt.xlabel("Number of Absences")
plt.ylabel("Final Grade (G3)")
plt.savefig("docs/figures/absences_vs_grade.png", dpi=300, bbox_inches="tight")
plt.show()

print("Visualization completed successfully.")
print("Charts saved in docs/figures/")
