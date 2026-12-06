
import { useEffect, useState } from "react";


import {
  GraduationCap,
  LayoutDashboard,
  Users,
  BrainCircuit,
  TrendingUp,
  ShieldAlert,
  BookOpen,
  Activity,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
  Moon,
  Sun,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import hageLogo from "./assets/hage-logo.jpg";
import "./App.css";

// ==========================================
// 1. DEFAULT STUDENT PROFILE
// ==========================================

const initialStudent = {
  school: "GP",
  sex: "F",
  age: 17,
  address: "U",
  famsize: "GT3",
  Pstatus: "T",

  Medu: 3,
  Fedu: 3,
  Mjob: "services",
  Fjob: "other",
  reason: "course",
  guardian: "mother",

  traveltime: 1,
  studytime: 2,
  failures: 0,

  schoolsup: "no",
  famsup: "yes",
  paid: "no",
  activities: "yes",
  nursery: "yes",
  higher: "yes",
  internet: "yes",
  romantic: "no",

  famrel: 4,
  freetime: 3,
  goout: 3,
  Dalc: 1,
  Walc: 2,
  health: 4,
  absences: 2,
};

// ==========================================
// 2. FORM OPTIONS
// ==========================================

const yesNo = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

const education = [
  { value: 0, label: "None" },
  { value: 1, label: "Primary (4th grade)" },
  { value: 2, label: "5th to 9th grade" },
  { value: 3, label: "Secondary education" },
  { value: 4, label: "Higher education" },
];

const scale5 = [1, 2, 3, 4, 5].map((n) => ({
  value: n,
  label: String(n),
}));

const jobOptions = [
  "teacher",
  "health",
  "services",
  "at_home",
  "other",
].map((value) => ({
  value,
  label: value.replace("_", " "),
}));

const failureOptions = [
  { value: 0, label: "No previous failures" },
  { value: 1, label: "One previous failure" },
  { value: 2, label: "Two previous failures" },
  { value: 3, label: "Three previous failures" },
];

// ==========================================
// 3. REUSABLE FORM FIELD
// ==========================================

function Field({
  label,
  name,
  value,
  onChange,
  options = [],
  type = "select",
  min,
  max,
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>

      {type === "number" ? (
        <input
          id={name}
          name={name}
          type="number"
          value={value}
          min={min ?? 0}
          max={max}
          step="1"
          onChange={(e) => {
            const inputValue = e.target.value;

            onChange(
              name,
              inputValue === "" ? "" : Number(inputValue)
            );
          }}
        />
      ) : (
        <select
          id={name}
          name={name}
          value={String(value)}
          onChange={(e) => {
            const selectedOption = options.find(
              (option) =>
                String(option.value) === e.target.value
            );

            if (selectedOption) {
              onChange(name, selectedOption.value);
            }
          }}
        >
          {options.map((option) => (
            <option
              key={String(option.value)}
              value={String(option.value)}
            >
              {String(option.label)}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}

// ==========================================
// 4. MAIN APPLICATION
// ==========================================

function App() {
  const [student, setStudent] = useState(initialStudent);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("hage-theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("hage-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // ========================================
  // UPDATE STUDENT PROFILE
  // ========================================

  const updateField = (name, value) => {
    setStudent((previous) => ({
      ...previous,
      [name]: value,
    }));

    setResult(null);
    setError("");
  };

  // ========================================
  // DYNAMIC CHART DATA
  // ========================================

  const chartData = [
    {
      subject: "Study time",
      value: student.studytime,
    },
    {
      subject: "Family relationship",
      value: student.famrel,
    },
    {
      subject: "Free time",
      value: student.freetime,
    },
    {
      subject: "Health",
      value: student.health,
    },
  ];

  // ========================================
  // GENERATE PREDICTION
  // ========================================

  const predict = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    // Check that all numeric fields contain values.
    const numericFields = [
      "age",
      "Medu",
      "Fedu",
      "traveltime",
      "studytime",
      "failures",
      "famrel",
      "freetime",
      "goout",
      "Dalc",
      "Walc",
      "health",
      "absences",
    ];

    for (const field of numericFields) {
      if (
        student[field] === "" ||
        student[field] === null ||
        !Number.isFinite(Number(student[field]))
      ) {
        setError(`Please enter a valid value for ${field}.`);
        setLoading(false);
        return;
      }
    }

    // Enforce dataset-compatible previous failure values.
   if (![0, 1, 2, 3].includes(Number(student.failures))) {
      setError(
        "Previous failures must be 0, 1, 2, or 3 or more."
      );
      setLoading(false);
      return;
    }

    const requestData = {
      ...student,
      age: Number(student.age),
      Medu: Number(student.Medu),
      Fedu: Number(student.Fedu),
      traveltime: Number(student.traveltime),
      studytime: Number(student.studytime),
      failures: Number(student.failures),
      famrel: Number(student.famrel),
      freetime: Number(student.freetime),
      goout: Number(student.goout),
      Dalc: Number(student.Dalc),
      Walc: Number(student.Walc),
      health: Number(student.health),
      absences: Number(student.absences),
    };

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/predict",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(requestData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        const message = Array.isArray(data.detail)
          ? data.detail
              .map((item) => item.msg)
              .join(", ")
          : data.detail || "Prediction request failed.";

        throw new Error(message);
      }

      if (
        typeof data.predicted_grade !== "number" ||
        typeof data.risk_probability !== "number"
      ) {
        throw new Error(
          "The API returned an unexpected prediction format."
        );
      }

      setResult(data);
    } catch (err) {
      setError(
        err.message.includes("Failed to fetch")
          ? "Cannot connect to the API. Make sure the FastAPI backend is running."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  // ========================================
  // RESET FORM
  // ========================================

  const resetForm = () => {
    setStudent({ ...initialStudent });
    setResult(null);
    setError("");
  };

  // ========================================
  // SUPPORT RECOMMENDATIONS
  // ========================================

  const supportRecommendations = result
    ? [
        ...(result.risk_probability >= result.risk_threshold
          ? [
              "Arrange a supportive conversation with the student to understand their academic needs.",
              "Consider reviewing the student's learning progress regularly.",
            ]
          : [
              "Continue monitoring academic progress through regular check-ins.",
              "Reinforce positive study habits and existing support systems.",
            ]),

        ...(student.failures > 0
          ? [
              "Review previous course difficulties and consider targeted academic support.",
            ]
          : []),

        ...(student.absences >= 10
          ? [
              "Discuss attendance barriers and explore appropriate attendance support.",
            ]
          : []),

        ...(student.studytime === 1
          ? [
              "Discuss whether a manageable, consistent study routine would be helpful.",
            ]
          : []),

        ...(student.schoolsup === "no"
          ? [
              "Explore whether additional school-based academic support would be useful.",
            ]
          : []),
      ]
    : [];

  
  // ========================================
  // RENDER DASHBOARD
  // ========================================

  return (
    <div className={`app-shell ${darkMode ? "dark-mode" : ""}`}>

      {/* SIDEBAR */}

      <aside
        className={`sidebar ${
          menuOpen ? "sidebar-open" : ""
        }`}
      >
        <div className="brand">
          <div className="brand-icon">
            <img
              src={hageLogo}
              alt="Hage logo"
              className="hage-logo"
            />
          </div>

          <div>
            <h2>Hage</h2>
            <span>AI-Powered Education</span>
          </div>

          <button
            className="close-menu"
            onClick={() => setMenuOpen(false)}
            type="button"
          >
            <X size={20} />
          </button>
        </div>

        <p className="nav-label">MAIN MENU</p>

        <nav>
          <a
            className="nav-link active"
            href="#overview"
            onClick={() => setMenuOpen(false)}
          >
            <LayoutDashboard size={19} />
            Overview
          </a>

          <a
            className="nav-link"
            href="#student-form"
            onClick={() => setMenuOpen(false)}
          >
            <Users size={19} />
            Student Assessment
          </a>

          <a
            className="nav-link"
            href="#analytics"
            onClick={() => setMenuOpen(false)}
          >
            <TrendingUp size={19} />
            Analytics
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <Sparkles size={20} />

            <strong>AI-powered insights</strong>

            <p>
              Caawiyaha Waxbarashadaada .
            </p>
          </div>

          <div className="sidebar-footer">
            <GraduationCap size={18} />
            <span>Student Performance AI</span>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}


      {/* MAIN CONTENT */}

      <main className="main-content">

        {/* TOP BAR */}

        <header className="topbar">
          <button
            className="menu-button"
            type="button"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={23} />
          </button>

          <div className="breadcrumb">
            Workspace / <strong>Overview</strong>
          </div>

          <button
            className="theme-toggle"
            type="button"
            onClick={() => setDarkMode((current) => !current)}
            aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
            title={`Switch to ${darkMode ? "light" : "dark"} mode`}
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            <span>{darkMode ? "Light mode" : "Dark mode"}</span>
          </button>

          
        </header>

        <div className="page-content">

          {/* WELCOME */}

          <section className="welcome-section" id="overview">
            <div>
              <div className="eyebrow">
                <Sparkles size={15} />
                INTELLIGENT EDUCATION ANALYTICS
              </div>

              <h1>Student Performance Dashboard</h1>

              <p>
                Predict academic outcomes and identify students
                who may need additional support.
              </p>
            </div>

            <div className="date-chip">
              <Activity size={16} />
              Prediction workspace
            </div>
          </section>

          {/* STATISTICS */}

          <section className="stats-grid">

            <div className="stat-card">
              <div className="stat-top">
                <span>Model type</span>
                <BrainCircuit size={25} />
              </div>

              <h2>Machine Learning</h2>
              <p>Regression + Classification</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Grade scale</span>
                <BookOpen size={19} />
              </div>

              <h2>0 – 20</h2>
              <p>Predicted final grade</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Risk threshold</span>
                <ShieldAlert size={19} />
              </div>

              <h2>40%</h2>
              <p>At-risk classification threshold</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Dataset</span>
                <Users size={19} />
              </div>

              <h2>649</h2>
              <p>Portuguese student records</p>
            </div>

          </section>

          {/* WORKSPACE */}

          <section className="workspace-grid">

            {/* STUDENT FORM */}

            <div
              className="panel form-panel"
              id="student-form"
            >
              <div className="panel-heading">
                <div>
                  <div className="section-kicker">
                    STUDENT PROFILE
                  </div>

                  <h2>Student Assessment</h2>

                  <p>
                    Enter the student's information to generate
                    a prediction.
                  </p>
                </div>

                <div className="heading-icon">
                  <Users size={21} />
                </div>
              </div>

              <form onSubmit={predict}>

                {/* PERSONAL INFORMATION */}

                <div className="form-section">
                  <h3>
                    <span>01</span>
                    Personal Information
                  </h3>

                  <div className="fields-grid">

                    <Field
                      label="School"
                      name="school"
                      value={student.school}
                      onChange={updateField}
                      options={[
                        {
                          value: "GP",
                          label: "Gabriel Pereira (GP)",
                        },
                        {
                          value: "MS",
                          label: "Mousinho da Silveira (MS)",
                        },
                      ]}
                    />

                    <Field
                      label="Sex"
                      name="sex"
                      value={student.sex}
                      onChange={updateField}
                      options={[
                        { value: "F", label: "Female" },
                        { value: "M", label: "Male" },
                      ]}
                    />

                    <Field
                      label="Age"
                      name="age"
                      type="number"
                      value={student.age}
                      onChange={updateField}
                      min={15}
                      max={22}
                    />

                    <Field
                      label="Home address"
                      name="address"
                      value={student.address}
                      onChange={updateField}
                      options={[
                        { value: "U", label: "Urban" },
                        { value: "R", label: "Rural" },
                      ]}
                    />

                    <Field
                      label="Family size"
                      name="famsize"
                      value={student.famsize}
                      onChange={updateField}
                      options={[
                        { value: "LE3", label: "3 or fewer" },
                        { value: "GT3", label: "More than 3" },
                      ]}
                    />

                    <Field
                      label="Parents' status"
                      name="Pstatus"
                      value={student.Pstatus}
                      onChange={updateField}
                      options={[
                        {
                          value: "T",
                          label: "Living together",
                        },
                        { value: "A", label: "Apart" },
                      ]}
                    />

                  </div>
                </div>

                {/* FAMILY BACKGROUND */}

                <div className="form-section">
                  <h3>
                    <span>02</span>
                    Family Background
                  </h3>

                  <div className="fields-grid">

                    <Field
                      label="Mother's education"
                      name="Medu"
                      value={student.Medu}
                      onChange={updateField}
                      options={education}
                    />

                    <Field
                      label="Father's education"
                      name="Fedu"
                      value={student.Fedu}
                      onChange={updateField}
                      options={education}
                    />

                    <Field
                      label="Mother's occupation"
                      name="Mjob"
                      value={student.Mjob}
                      onChange={updateField}
                      options={jobOptions}
                    />

                    <Field
                      label="Father's occupation"
                      name="Fjob"
                      value={student.Fjob}
                      onChange={updateField}
                      options={jobOptions}
                    />

                    <Field
                      label="Reason for choosing school"
                      name="reason"
                      value={student.reason}
                      onChange={updateField}
                      options={[
                        { value: "home", label: "Home" },
                        {
                          value: "reputation",
                          label: "Reputation",
                        },
                        { value: "course", label: "Course" },
                        { value: "other", label: "Other" },
                      ]}
                    />

                    <Field
                      label="Student's guardian"
                      name="guardian"
                      value={student.guardian}
                      onChange={updateField}
                      options={[
                        { value: "mother", label: "Mother" },
                        { value: "father", label: "Father" },
                        { value: "other", label: "Other" },
                      ]}
                    />

                  </div>
                </div>

                {/* ACADEMIC BACKGROUND */}

                <div className="form-section">
                  <h3>
                    <span>03</span>
                    Academic Background
                  </h3>

                  <div className="fields-grid">

                    <Field
                      label="Travel time"
                      name="traveltime"
                      value={student.traveltime}
                      onChange={updateField}
                      options={[
                        {
                          value: 1,
                          label: "Less than 15 min",
                        },
                        {
                          value: 2,
                          label: "15–30 min",
                        },
                        {
                          value: 3,
                          label: "30–60 min",
                        },
                        {
                          value: 4,
                          label: "Over 1 hour",
                        },
                      ]}
                    />

                    <Field
                      label="Weekly study time"
                      name="studytime"
                      value={student.studytime}
                      onChange={updateField}
                      options={[
                        {
                          value: 1,
                          label: "Less than 2 hours",
                        },
                        {
                          value: 2,
                          label: "2–5 hours",
                        },
                        {
                          value: 3,
                          label: "5–10 hours",
                        },
                        {
                          value: 4,
                          label: "Over 10 hours",
                        },
                      ]}
                    />

                    <Field
                      label="Past class failures"
                      name="failures"
                      value={student.failures}
                      onChange={updateField}
                      options={failureOptions}
                    />

                  </div>
                </div>

                {/* EDUCATIONAL SUPPORT */}

                <div className="form-section">
                  <h3>
                    <span>04</span>
                    Educational Support
                  </h3>

                  <div className="fields-grid">

                    <Field
                      label="School support"
                      name="schoolsup"
                      value={student.schoolsup}
                      onChange={updateField}
                      options={yesNo}
                    />

                    <Field
                      label="Family support"
                      name="famsup"
                      value={student.famsup}
                      onChange={updateField}
                      options={yesNo}
                    />

                    <Field
                      label="Paid extra classes"
                      name="paid"
                      value={student.paid}
                      onChange={updateField}
                      options={yesNo}
                    />

                    <Field
                      label="Extra-curricular activities"
                      name="activities"
                      value={student.activities}
                      onChange={updateField}
                      options={yesNo}
                    />

                    <Field
                      label="Attended nursery school"
                      name="nursery"
                      value={student.nursery}
                      onChange={updateField}
                      options={yesNo}
                    />

                    <Field
                      label="Wants higher education"
                      name="higher"
                      value={student.higher}
                      onChange={updateField}
                      options={yesNo}
                    />

                  </div>
                </div>

                {/* LIFESTYLE AND WELLBEING */}

                <div className="form-section">
                  <h3>
                    <span>05</span>
                    Lifestyle & Wellbeing
                  </h3>

                  <div className="fields-grid">

                    <Field
                      label="Internet access"
                      name="internet"
                      value={student.internet}
                      onChange={updateField}
                      options={yesNo}
                    />

                    <Field
                      label="In a romantic relationship"
                      name="romantic"
                      value={student.romantic}
                      onChange={updateField}
                      options={yesNo}
                    />

                    <Field
                      label="Family relationship (1–5)"
                      name="famrel"
                      value={student.famrel}
                      onChange={updateField}
                      options={scale5}
                    />

                    <Field
                      label="Free time (1–5)"
                      name="freetime"
                      value={student.freetime}
                      onChange={updateField}
                      options={scale5}
                    />

                    <Field
                      label="Going out (1–5)"
                      name="goout"
                      value={student.goout}
                      onChange={updateField}
                      options={scale5}
                    />

                    <Field
                      label="Workday alcohol consumption (1–5)"
                      name="Dalc"
                      value={student.Dalc}
                      onChange={updateField}
                      options={scale5}
                    />

                    <Field
                      label="Weekend alcohol consumption (1–5)"
                      name="Walc"
                      value={student.Walc}
                      onChange={updateField}
                      options={scale5}
                    />

                    <Field
                      label="Current health (1–5)"
                      name="health"
                      value={student.health}
                      onChange={updateField}
                      options={scale5}
                    />

                    <Field
                      label="School absences"
                      name="absences"
                      type="number"
                      value={student.absences}
                      onChange={updateField}
                      min={0}
                    />

                  </div>
                </div>

                {/* FORM BUTTONS */}

                <div className="form-actions">

                  <button
                    type="button"
                    className="reset-button"
                    onClick={resetForm}
                  >
                    Reset form
                  </button>

                  <button
                    type="submit"
                    className="predict-button"
                    disabled={loading}
                  >
                    {loading
                      ? "Analyzing student..."
                      : "Generate AI Prediction"}

                    {!loading && <ArrowUpRight size={18} />}
                  </button>

                </div>
              </form>

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

            </div>

            {/* RIGHT COLUMN */}

            <div className="right-column">

              {/* AI PREDICTION */}

              <div className="panel results-panel">

                <div className="panel-heading">
                  <div>
                    <div className="section-kicker">
                      PREDICTION OUTPUT
                    </div>

                    <h2>AI Assessment</h2>

                    <p>
                      Results from the trained ML models.
                    </p>
                  </div>

                  <div className="heading-icon">
                    <BrainCircuit size={21} />
                  </div>
                </div>

                {!result ? (

                  <div className="empty-result">
                    <div className="empty-icon">
                      <Sparkles size={28} />
                    </div>

                    <h3>Ready to analyze</h3>

                    <p>
                      Complete the student profile and generate
                      a prediction to see the AI assessment here.
                    </p>
                  </div>

                ) : (

                  <div className="prediction-results">

                    <div className="grade-result">
                      <span>Predicted final grade</span>

                      <div className="grade-number">
                        {result.predicted_grade.toFixed(2)}
                        <small>/20</small>
                      </div>

                      <div className="grade-track">
                        <div
                          style={{
                            width: `${Math.max(
                              0,
                              Math.min(
                                100,
                                (result.predicted_grade / 20) * 100
                              )
                            )}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div
                      className={`risk-result ${
                        result.risk_status === "At Risk"
                          ? "risk-high"
                          : "risk-low"
                      }`}
                    >
                      <div className="risk-result-top">
                        <ShieldAlert size={20} />
                        <span>Academic risk screening</span>
                      </div>

                      <h3>{result.risk_status}</h3>

                      <strong>
                        {(result.risk_probability * 100).toFixed(1)}%
                      </strong>

                      <p>Estimated at-risk probability</p>
                    </div>

                    <div className="result-note">
                      <Activity size={17} />

                      <p>
                        Screening threshold:{" "}
                        {(result.risk_threshold * 100).toFixed(0)}%.
                        This is a model-generated screening signal,
                        not a definitive judgment.
                      </p>
                    </div>

                  </div>

                )}

              </div>

              {/* STUDENT INDICATORS */}

              <div
                className="panel analytics-panel"
                id="analytics"
              >

                <div className="panel-heading">
                  <div>
                    <div className="section-kicker">
                      STUDENT INDICATORS
                    </div>

                    <h2>Profile Overview</h2>
                  </div>

                  <div className="heading-icon">
                    <TrendingUp size={21} />
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={220}>
                  <BarChart
                    data={chartData}
                    layout="vertical"
                    margin={{
                      top: 5,
                      right: 10,
                      left: 10,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      horizontal={false}
                      stroke={darkMode ? "#303b52" : "#e8ebf2"}
                    />

                    <XAxis
                      type="number"
                      domain={[0, 5]}
                      tickCount={6}
                      tick={{ fill: darkMode ? "#aab5c8" : "#727b90", fontSize: 10 }}
                      axisLine={{ stroke: darkMode ? "#46516a" : "#dfe3ec" }}
                      tickLine={{ stroke: darkMode ? "#46516a" : "#dfe3ec" }}
                    />

                    <YAxis
                      type="category"
                      dataKey="subject"
                      width={110}
                      tick={{ fontSize: 10, fill: darkMode ? "#aab5c8" : "#727b90" }}
                      axisLine={{ stroke: darkMode ? "#46516a" : "#dfe3ec" }}
                      tickLine={false}
                    />

                    <Tooltip
                      contentStyle={{
                        background: darkMode ? "#172238" : "#ffffff",
                        border: `1px solid ${darkMode ? "#35425b" : "#e6e8f0"}`,
                        borderRadius: "8px",
                        color: darkMode ? "#edf2fb" : "#30374b",
                      }}
                      labelStyle={{
                        color: darkMode ? "#edf2fb" : "#30374b",
                      }}
                    />

                    <Bar
                      dataKey="value"
                      fill="#6478e8"
                      radius={[0, 5, 5, 0]}
                      barSize={13}
                    />

                  </BarChart>
                </ResponsiveContainer>

                <div className="absences-summary">
                  <div>
                    <span>Reported school absences</span>
                    <strong>{student.absences}</strong>
                  </div>

                  <span className="absences-unit">
                    days
                  </span>
                </div>

                <p className="chart-caption">
                  Values update as you edit the student profile.
                  Study time uses a 1–4 scale; other chart
                  indicators use a 1–5 scale.
                </p>

              </div>

              {/* SYSTEM INFORMATION */}

              <div className="insight-card">
                <div className="insight-icon">
                  <Sparkles size={20} />
                </div>

                <div>
                  <strong>About this system</strong>

                  <p>
                    The models use 30 student attributes and
                    exclude previous-period grades to support
                    an early-warning prediction approach.
                  </p>
                </div>
              </div>

              {/* STUDENT SUPPORT RECOMMENDATIONS */}

              {result && (
                <div className="panel recommendations-panel">

                  <div className="panel-heading">
                    <div>
                      <div className="section-kicker">
                        STUDENT SUPPORT
                      </div>

                      <h2>Recommended Follow-up</h2>

                      <p>
                        Suggested actions based on the screening
                        result and student profile.
                      </p>
                    </div>

                    <div className="heading-icon">
                      <BookOpen size={21} />
                    </div>
                  </div>

                  <div className="recommendation-list">

                    {supportRecommendations.map(
                      (recommendation, index) => (
                        <div
                          className="recommendation-item"
                          key={index}
                        >
                          <span>{index + 1}</span>
                          <p>{recommendation}</p>
                        </div>
                      )
                    )}

                  </div>

                  <p className="recommendation-disclaimer">
                    These suggestions support human review.
                    They should not replace professional
                    educational judgment or direct communication
                    with the student.
                  </p>

                </div>
              )}

            </div>
          </section>

          {/* FOOTER */}

          <footer className="page-footer">
            <span>
              Hage · AI-Powered Student Performance
              Prediction System
            </span>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default App;
