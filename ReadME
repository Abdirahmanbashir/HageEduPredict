# HageEduPredict – AI-Powered Student Performance Prediction System

HageEduPredict is an AI-powered student performance prediction and early-warning system. It uses machine learning to estimate students' final academic grades and identify students who may be at risk of academic failure.

The project aims to support educators and academic institutions by providing data-driven insights that can help them identify students who may need additional academic support.

## Project Objectives

- Predict students' final grades using academic, personal, and social information.
- Identify students who may be at risk of failing.
- Provide an early-warning mechanism that can support timely academic intervention.
- Present prediction results through an interactive web dashboard.

## Main Features

- **Student assessment:** Enter student information through a structured web form.
- **Grade prediction:** Estimate a student's final grade on a 0–20 scale.
- **At-risk identification:** Classify students as At Risk or Not At Risk.
- **Prediction dashboard:** Display prediction results and student-related analytics.
- **Early-warning support:** Highlight students who may require additional academic attention.

## Technologies Used

### Machine Learning and Backend

- Python
- Pandas and NumPy for data processing
- Scikit-learn for machine learning
- Joblib for saving and loading trained models
- FastAPI for the prediction API
- Pydantic for input validation
- Uvicorn for running the backend server

### Frontend

- React 19
- JavaScript
- Vite
- Recharts for data visualization
- Lucide React for icons
- CSS for styling

## Dataset

The project uses the Portuguese-language student performance dataset from the UCI Machine Learning Repository.

The dataset contains 649 student records and 33 original variables. It includes information about students' demographic backgrounds, family circumstances, study habits, school-related factors, and academic performance.

For this project:

- Final grade (`G3`) is the prediction target.
- Previous-period grades (`G1` and `G2`) are excluded from the input features to avoid relying on earlier grades when making predictions.
- The remaining 30 variables are used as model inputs.
- The dataset contains 17 categorical and 13 numerical predictors.

The classification target is defined as:

- **At Risk:** Final grade below 10.
- **Not At Risk:** Final grade of 10 or higher.

Dataset source: [UCI Student Performance Dataset](https://archive.ics.uci.edu/dataset/320/student+performance)

## Machine Learning Methodology

The project includes two prediction tasks.

### 1. Grade Prediction

Regression models were trained to estimate the student's final grade:

- Linear Regression
- Random Forest Regressor
- Gradient Boosting Regressor

The models were evaluated using Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), and R-squared (R²).

Gradient Boosting was provisionally selected based on its cross-validation performance.

### 2. At-Risk Classification

Classification models were trained to identify students whose final grades are below 10:

- Logistic Regression
- Random Forest Classifier
- Gradient Boosting Classifier

The models were evaluated using precision, recall, F1-score, and ROC-AUC.

Logistic Regression was selected for the early-warning task because of its stronger recall-oriented performance. A decision threshold of 0.40 was selected to increase the detection of potentially at-risk students.

## Model Evaluation

The data was divided into training and testing sets using an 80:20 split, with a fixed random state of 42. The training data was also evaluated through cross-validation.

### Regression results

| Model             | Test MAE | Test RMSE | Test R² |
| ----------------- | -------- | --------- | ------- |
| Linear Regression | 2.156    | 2.862     | 0.160   |
| Random Forest     | 2.050    | 2.813     | 0.189   |
| Gradient Boosting | 2.080    | 2.810     | 0.190   |

### Classification results

The selected Logistic Regression classifier was evaluated on the held-out test set using a threshold of 0.40.

| Metric    | Test result |
| --------- | ----------- |
| Accuracy  | 0.754       |
| Precision | 0.357       |
| Recall    | 0.750       |
| F1-score  | 0.484       |
| ROC-AUC   | 0.776       |

The model identified 15 of the 20 at-risk students in the test set. It also produced false-positive predictions, which means some students classified as at risk were not actually below the failure threshold.

These results demonstrate the importance of balancing early detection with the need to avoid unnecessary alerts.

## System Architecture

The system consists of three main components:

1. **Frontend:** A React dashboard through which users enter student information and view prediction results.
2. **Backend API:** A FastAPI application that validates incoming student data and processes prediction requests.
3. **Machine learning models:** Trained regression and classification pipelines loaded by the backend to generate predictions.

The frontend communicates with the backend through HTTP requests. The backend returns the predicted grade, at-risk model score, risk classification, and decision threshold.

## Running the Project Locally

### Requirements

- Python
- Node.js and npm
- Git (optional)

### 1. Start the backend

Open PowerShell in the project root directory:

```powershell
.\.venv\Scripts\Activate.ps1
uvicorn backend.app.main:app --reload
```

The API documentation is available at:

[http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

### 2. Start the frontend

Open a second PowerShell terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the dashboard at:

[http://localhost:5173/](http://localhost:5173/)

Keep both development servers running while using the application.

## Project Structure

```text
INSA_CapstoneProject/
│
├── backend/
│   └── app/
│       ├── api/
│       ├── schemas/
│       └── main.py
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── ml/
│   └── saved_models/
│       ├── gradient_boosting.joblib
│       └── logistic_regression_classifier.joblib
│
├── docs/
├── requirements.txt
└── README.md
```

## Limitations

- The dataset represents students from two Portuguese schools and may not represent other educational systems.
- The models learn patterns from historical data and may not perform equally well in different schools or populations.
- The regression results show limited explanatory performance, so grade predictions should be treated as estimates.
- The classification model has false-positive and false-negative predictions.
- The classifier's output score has not been verified through probability calibration.
- The system is intended to support educators, not replace professional academic judgment.
- The current system uses the trained models and does not provide persistent student-record storage.

## Future Improvements

- Evaluate the models using larger and more diverse educational datasets.
- Validate the system with locally collected student data.
- Improve prediction performance through further feature engineering and model evaluation.
- Investigate probability calibration and decision-threshold optimization.
- Add explainability methods to help educators understand model predictions.
- Introduce secure student-record management and role-based access.
- Conduct usability testing with educators and academic institutions.
- Monitor model performance and evaluate potential bias across student groups.

## Responsible Use

HageEduPredict is an academic decision-support system. Its predictions should be considered alongside teacher observations, student circumstances, and other relevant academic information.

An at-risk prediction should be treated as an indication that further assessment may be useful, not as a definitive judgment about a student's ability or future performance.

## Project Information

**Project:** HageEduPredict – AI-Powered Student Performance Prediction System  
**Project Area:** Artificial Intelligence and Machine Learning  
**Application Type:** Web-based prediction and early-warning system  
**Purpose:** Academic decision support