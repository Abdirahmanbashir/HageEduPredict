# HageEduPredict
## AI-Powered Student Performance Prediction and Early-Warning System

**Technical Project Report**

---

## Abstract

Student academic performance is influenced by several factors, including study habits, family background, social circumstances, and school-related conditions. Identifying students who may experience academic difficulties early enough can help educators provide appropriate support.

HageEduPredict is a machine-learning-based student performance prediction and early-warning system developed to estimate students' final academic grades and identify those who may be at risk of academic failure. The system uses the Portuguese student performance dataset from the UCI Machine Learning Repository. It combines regression and classification approaches to address two related tasks: predicting final grades and identifying students whose final grades are below the defined passing threshold.

Three regression algorithms—Linear Regression, Random Forest, and Gradient Boosting—were evaluated. Three classification algorithms—Logistic Regression, Random Forest, and Gradient Boosting—were also compared. Gradient Boosting was provisionally selected for grade prediction based on cross-validation performance, while Logistic Regression was selected for at-risk classification because of its recall-oriented performance.

The selected classification model achieved 75.4% accuracy, 75.0% recall, an F1-score of 0.484, and a ROC-AUC of 0.776 on the held-out test set at a decision threshold of 0.40. The system was implemented using a React frontend and a FastAPI backend, integrating the trained machine-learning models into an interactive web dashboard.

The results demonstrate the feasibility of developing an integrated student performance prediction and early-warning application. However, the system requires further validation using more diverse educational datasets before it can be applied in real institutional settings.

**Keywords:** Artificial Intelligence, Machine Learning, Student Performance, Educational Data Mining, Grade Prediction, Early-Warning System, Logistic Regression, Gradient Boosting.

---

## 1. Introduction

Academic performance is an important indicator of student progress. However, students may experience academic difficulties for different reasons, and these difficulties are not always identified early.

Educational data mining and machine learning provide opportunities to analyze student-related information and identify patterns associated with academic outcomes. Predictive models can estimate academic performance and help identify students who may benefit from additional attention.

HageEduPredict was developed to explore this opportunity through a web-based application. The system analyzes student information and generates two outputs: an estimated final academic grade and an at-risk classification.

The project focuses on using machine learning as a decision-support mechanism. It is not intended to replace educators or make final decisions about students.

## 2. Problem Statement

Educational institutions need effective ways to identify students who may be experiencing academic difficulties. Traditional assessment methods often rely on examination results and teacher observations. Although these methods remain important, they may not always provide an early indication of potential academic risk.

A predictive system can help analyze multiple student-related factors together and identify patterns that may be associated with lower academic performance.

The main problem addressed by this project is the development of an integrated system capable of estimating student performance and identifying potential academic risk using available student information.

## 3. Project Objectives

### 3.1 General Objective

To develop an AI-powered student performance prediction and early-warning system that estimates final academic grades and identifies students who may be at risk of academic failure.

### 3.2 Specific Objectives

1. Examine and preprocess a student performance dataset.
2. Identify relevant variables associated with student academic outcomes.
3. Develop regression models for predicting final academic grades.
4. Develop classification models for identifying at-risk students.
5. Evaluate and compare the performance of different machine-learning algorithms.
6. Integrate the selected models into a FastAPI backend.
7. Develop a React-based dashboard for submitting student information and displaying predictions.
8. Present the results in a form that can support educational decision-making.

## 4. Dataset Description

### 4.1 Dataset Source

The project uses the Student Performance dataset from the UCI Machine Learning Repository.

The dataset contains records of students from two Portuguese schools. It includes demographic, family, social, study-related, and academic information.

Dataset source:

https://archive.ics.uci.edu/dataset/320/student+performance

### 4.2 Dataset Characteristics

The Portuguese-language dataset used in this project contains:

| Characteristic | Description |
|---|---|
| Number of records | 649 |
| Original variables | 33 |
| Prediction target | G3 |
| Target scale | 0–20 |
| Input variables used | 30 |
| Numerical predictors | 13 |
| Categorical predictors | 17 |
| Missing values | None identified |
| Duplicate records | None identified |

The final grade variable, G3, represents the student's final academic grade.

The target variable has the following descriptive statistics:

| Statistic | G3 |
|---|---:|
| Mean | 11.906 |
| Standard deviation | 3.231 |
| Minimum | 0 |
| First quartile | 10 |
| Median | 12 |
| Third quartile | 14 |
| Maximum | 19 |

### 4.3 Feature Selection

The original dataset includes three academic grade variables: G1, G2, and G3.

G3 was selected as the prediction target. G1 and G2 were excluded from the input features.

This decision was made to avoid depending on earlier-period grades when estimating final performance. It also makes the system more suitable for an early-warning scenario in which earlier grades may not yet be available.

The remaining 30 variables were used as predictors.

### 4.4 Classification Target

For the early-warning task, the final grade was converted into a binary classification target:

- **At Risk (1):** G3 below 10.
- **Not At Risk (0):** G3 greater than or equal to 10.

The dataset contains 549 students in the not-at-risk category and 100 students in the at-risk category.

This represents an imbalanced classification problem because the at-risk group is smaller than the not-at-risk group.

## 5. Methodology

### 5.1 Data Preparation

The dataset was examined before model development. The checks included:

- Reviewing the number of records and variables.
- Checking missing values.
- Checking duplicate records.
- Identifying numerical and categorical variables.
- Examining the distribution of the final grade.
- Defining the regression target and classification target.
- Excluding G1 and G2 from the predictor variables.

The dataset contained no identified missing values or duplicate records in the checks performed.

### 5.2 Training and Testing

The dataset was divided into training and testing subsets using an 80:20 split.

| Subset | Number of records |
|---|---:|
| Training | 519 |
| Testing | 130 |
| Total | 649 |

A fixed random state of 42 was used to support reproducibility.

Cross-validation was used during model comparison to assess performance across different training-data partitions.

### 5.3 Regression Models

The regression task estimates the student's final grade on a scale from 0 to 20.

Three algorithms were evaluated:

**Linear Regression:** Used as a baseline model to examine the relationship between input variables and the final grade.

**Random Forest Regressor:** An ensemble learning method that combines multiple decision trees to model potentially nonlinear relationships.

**Gradient Boosting Regressor:** An ensemble method that builds decision trees sequentially, with each new model attempting to improve on previous errors.

The regression models were evaluated using:

- Mean Absolute Error (MAE)
- Root Mean Squared Error (RMSE)
- R-squared (R²)

Lower MAE and RMSE values indicate smaller prediction errors. Higher R² indicates that the model explains a larger proportion of the variation in the target variable.

### 5.4 Classification Models

The classification task identifies whether a student belongs to the at-risk or not-at-risk category.

Three algorithms were evaluated:

**Logistic Regression:** A classification algorithm that estimates the relationship between input variables and the probability score associated with a binary outcome.

**Random Forest Classifier:** An ensemble classifier that combines predictions from multiple decision trees.

**Gradient Boosting Classifier:** An ensemble classifier that builds successive decision trees to improve classification performance.

The classification models were evaluated using:

- Precision
- Recall
- F1-score
- ROC-AUC

Recall was particularly important because the early-warning system should identify as many genuinely at-risk students as reasonably possible.

### 5.5 Decision Threshold Selection

The Logistic Regression classifier produces a model score for the at-risk class.

The default classification threshold of 0.50 was not assumed to be the best choice for an early-warning application.

Instead, different thresholds were examined using out-of-fold predictions generated from the training data. A threshold of 0.40 was provisionally selected to give greater emphasis to recall.

The threshold was selected using training data rather than the held-out test set.

The score is referred to as an at-risk model score because probability calibration has not been independently verified.

## 6. Model Evaluation and Results

### 6.1 Regression Results

The following table presents the regression models' performance on the held-out test set.

| Model | Test MAE | Test RMSE | Test R² |
|---|---:|---:|---:|
| Linear Regression | 2.156 | 2.862 | 0.160 |
| Random Forest | 2.050 | 2.813 | 0.189 |
| Gradient Boosting | 2.080 | 2.810 | 0.190 |

Cross-validation results were:

| Model | CV MAE | CV RMSE | CV R² |
|---|---:|---:|---:|
| Linear Regression | 1.991 | 2.739 | 0.271 |
| Random Forest | 1.995 | 2.713 | 0.288 |
| Gradient Boosting | 1.986 | 2.698 | 0.298 |

Gradient Boosting achieved the strongest cross-validation results among the evaluated regression models and was provisionally selected for the grade-prediction task.

However, Random Forest achieved a slightly lower test MAE. The differences between the models are relatively small, and the R² values indicate that the models explain only a limited proportion of the variation in final grades.

Therefore, the selected regression model should be treated as an estimation tool rather than a highly accurate measure of individual student performance.

### 6.2 Classification Cross-Validation Results

The classification models were compared using cross-validation.

| Model | CV Precision | CV Recall | CV F1-score | CV ROC-AUC |
|---|---:|---:|---:|---:|
| Logistic Regression | 0.339 | 0.625 | 0.440 | 0.759 |
| Random Forest | 0.460 | 0.325 | 0.379 | 0.832 |
| Gradient Boosting | 0.519 | 0.263 | 0.337 | 0.819 |

Logistic Regression achieved the highest recall and F1-score among the three models in this comparison. Random Forest and Gradient Boosting achieved higher precision and ROC-AUC, but their recall values were lower.

Since the project emphasizes early identification of students who may be at risk, Logistic Regression was selected for the classification task.

### 6.3 Classification Threshold Evaluation

Different decision thresholds were examined using training-data out-of-fold predictions.

| Threshold | Precision | Recall | F1-score |
|---:|---:|---:|---:|
| 0.15 | 0.228 | 0.812 | 0.356 |
| 0.20 | 0.246 | 0.788 | 0.375 |
| 0.25 | 0.274 | 0.762 | 0.403 |
| 0.30 | 0.281 | 0.712 | 0.403 |
| 0.35 | 0.306 | 0.688 | 0.423 |
| 0.40 | 0.321 | 0.675 | 0.435 |
| 0.45 | 0.329 | 0.662 | 0.440 |
| 0.50 | 0.338 | 0.625 | 0.439 |
| 0.55 | 0.326 | 0.538 | 0.406 |
| 0.60 | 0.325 | 0.488 | 0.390 |

A threshold of 0.40 was selected as a recall-oriented operating point. It prioritizes identifying potentially at-risk students, while accepting that more students who are not actually at risk may also receive alerts.

### 6.4 Final Classification Test Results

The selected Logistic Regression model was evaluated on the held-out test set using the 0.40 threshold.

| Metric | Result |
|---|---:|
| Accuracy | 0.754 |
| Precision | 0.357 |
| Recall | 0.750 |
| F1-score | 0.484 |
| ROC-AUC | 0.776 |

The test set contained 20 genuinely at-risk students.

The model identified 15 of these students and missed 5. It also generated 27 false-positive predictions.

The classification results can be summarized as follows:

| Outcome | Number |
|---|---:|
| True positives | 15 |
| False positives | 27 |
| True negatives | 83 |
| False negatives | 5 |
| Total test records | 130 |

The recall of 0.750 indicates that the model identified 75% of the at-risk students in the test set.

However, the precision of 0.357 indicates that many students flagged by the model were not actually in the at-risk category.

This trade-off is important when interpreting early-warning predictions. The model can help identify students for further assessment, but its alerts should not be treated as confirmed academic outcomes.

## 7. System Design and Implementation

### 7.1 System Architecture

HageEduPredict uses a frontend-backend architecture consisting of three main components:

1. React-based frontend dashboard.
2. FastAPI backend service.
3. Trained machine-learning prediction models.

The frontend collects student information and sends it to the backend through an HTTP request.

The backend validates the submitted data using Pydantic schemas, loads the trained model pipelines, and generates the required predictions.

The prediction results are returned to the frontend and displayed through the dashboard.

### 7.2 Backend Implementation

The backend was developed using Python and FastAPI.

Its main responsibilities include:

- Receiving student information.
- Validating input fields.
- Loading the trained regression and classification models.
- Generating the estimated final grade.
- Generating the at-risk model score.
- Applying the classification threshold.
- Returning structured prediction results.

The trained models are stored using Joblib and loaded by the backend application.

The prediction response includes:

- Predicted grade.
- At-risk model score.
- Risk classification.
- Decision threshold.
- Grade scale.

### 7.3 Frontend Implementation

The frontend was developed using React and Vite.

It provides an interactive dashboard with the following main sections:

**Overview:** Presents the main dashboard interface and project information.

**Student Assessment:** Allows users to enter student-related information and request a prediction.

**Analytics:** Presents student-related analytical visualizations.

Recharts is used for data visualization, while Lucide React provides interface icons.

### 7.4 API Integration

The frontend communicates with the FastAPI backend to submit student data and receive prediction results.

The integration was tested successfully, and the application returned prediction results through the dashboard.

A sample API response from the integration test was:

| Output | Example result |
|---|---:|
| Predicted grade | 13.44 |
| At-risk model score | 0.059 |
| Risk status | Not At Risk |
| Risk threshold | 0.40 |
| Grade scale | 0–20 |

This is an example of a system prediction, not a result from the held-out model evaluation.

## 8. Limitations

Several limitations should be considered when interpreting the results.

### 8.1 Dataset Generalizability

The dataset represents students from two Portuguese schools. Educational systems, student populations, grading practices, and social conditions may differ in other countries.

The model therefore requires validation using data from the intended deployment environment.

### 8.2 Regression Performance

The regression models achieved relatively low R² values on the test set. This indicates that the available features do not explain all the variation in students' final grades.

Predicted grades should be interpreted as estimates rather than precise outcomes.

### 8.3 Classification Errors

The selected classification model achieved high recall relative to the other evaluated models, but its precision was low.

False-positive predictions may lead to unnecessary follow-up, while false negatives may result in some at-risk students not being identified.

### 8.4 Probability Calibration

The classification model's output score has not been independently calibrated. Therefore, the score should not be interpreted as a verified real-world probability of failure.

### 8.5 Limited External Validation

The models were evaluated using the available dataset and a held-out test set. Further evaluation on independent datasets is needed to assess performance in different educational environments.

### 8.6 Decision-Support Scope

The system is a decision-support prototype. It does not replace teacher judgment, academic counselling, or institutional assessment procedures.

## 9. Future Improvements

Future development could focus on the following areas:

1. **Local dataset validation:** Collect and evaluate student data from additional educational institutions, subject to appropriate permissions and privacy safeguards.
2. **Feature engineering:** Investigate additional variables and representations that may improve prediction performance.
3. **Model optimization:** Explore additional algorithms, hyperparameter tuning, and more robust validation strategies.
4. **Probability calibration:** Evaluate calibration methods to improve the interpretation of classification scores.
5. **Explainable AI:** Introduce methods such as SHAP to help educators understand which features influence predictions.
6. **Secure data management:** Introduce secure student-record storage and appropriate access controls.
7. **Model monitoring:** Monitor prediction quality and identify performance changes when the system is used with new data.
8. **Fairness evaluation:** Examine whether prediction errors differ across student groups and take appropriate steps to address potential bias.
9. **User evaluation:** Conduct usability testing with educators and other intended users.
10. **Deployment:** Prepare the application for secure deployment in a controlled institutional environment.

## 10. Conclusion

HageEduPredict demonstrates how machine learning and web technologies can be combined to develop a student performance prediction and early-warning system.

The project addresses two related tasks: estimating final academic grades and identifying students who may be at risk of academic failure. Several regression and classification algorithms were evaluated, and selected models were integrated into a React and FastAPI application.

The results show that Logistic Regression can identify a substantial proportion of at-risk students when operated at a recall-oriented decision threshold. However, the associated false-positive predictions and the limited regression performance demonstrate that further improvements are necessary.

Overall, the project provides a functional academic prototype and a foundation for further research into educational data mining, predictive analytics, and AI-supported student interventions.

## References

1. Cortez, P., & Silva, A. M. G. (2008). Using data mining to predict secondary school student performance. In *Proceedings of the 5th Annual Future Business Technology Conference (FUBUTEC 2008)*, 5–12.

2. UCI Machine Learning Repository. (2008). *Student Performance Dataset*. https://archive.ics.uci.edu/dataset/320/student+performance

3. Pedregosa, F., Varoquaux, G., Gramfort, A., et al. (2011). Scikit-learn: Machine Learning in Python. *Journal of Machine Learning Research, 12*, 2825–2830.

4. FastAPI Documentation. https://fastapi.tiangolo.com/

5. React Documentation. https://react.dev/

---

**Report note:** The evaluation figures in this report reflect the results recorded during project development. They should be checked against the final saved model evaluation outputs before formal submission. The report describes the implemented system and distinguishes current functionality from proposed future improvements.