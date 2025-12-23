
---

# Pregnancy Risk Prediction & Management App

This project is a sophisticated, cross-platform mobile application designed to empower healthcare workers (ASHA, ANM, Medical Officers) by providing real-time, AI-driven risk assessment for pregnancies. The app goes beyond simple prediction by offering detailed, role-specific action plans and a proactive follow-up scheduling system to ensure timely patient care.

## Key Features

-   **Comprehensive Data Entry:** An intuitive, scrollable form captures detailed patient information across demographics, vitals, medical history, and mental health scores.
-   **Advanced AI Prediction:** Integrates a pre-trained 35-feature Random Forest model to deliver nuanced and accurate risk predictions.
-   **Role-Based Action Plans:** For high-risk cases, the app generates a dynamic, structured set of recommendations tailored specifically for ASHA Workers, ANMs, and Medical Officers, outlining both short-term and long-term actions.
-   **Proactive Follow-up System:** Allows users to schedule follow-up visits directly from the results screen for high-risk patients.
-   **Local Notifications:** Schedules and delivers local device notifications to remind healthcare workers of upcoming appointments, reducing missed follow-ups and improving patient management.
-   **Optimized for Performance:** Utilizes a custom Development Build (`.apk`) which pre-packages all native code, ensuring fast startup times and reliable performance, independent of the Expo Go app.

## Application Screens

1.  **Input Screen:** A comprehensive form where the user inputs all required patient data. It includes numeric fields, toggles for boolean values, and specific-format inputs like Blood Pressure.
2.  **Results Screen:** Displays the prediction summary (Risk Level and Percentage). For high-risk cases, it conditionally renders a detailed, card-based layout showing the role-specific action plans. It provides buttons to start a new assessment or schedule a follow-up.
3.  **Schedule Visit Screen:** A dedicated screen, accessible for high-risk patients, that features a native date picker to schedule a follow-up appointment and set a local notification reminder.

## Machine Learning Model & Feature Engineering

The application's intelligence is driven by a `scikit-learn` Random Forest model that utilizes **35 distinct features**. These are a combination of direct user inputs and variables calculated on the backend.

### Direct User Inputs (21 Fields)

The following data points are collected directly from the mobile app's form:
1.  **Age** (years)
2.  **Height** (cm)
3.  **Initial Weight** (kg)
4.  **Current Weight** (kg)
5.  **Gravida** (Total pregnancies)
6.  **Parity** (Live births)
7.  **Abortions**
8.  **Gestational Age** (weeks)
9.  **Blood Pressure (BP)** (as a string, e.g., "120/80")
10. **Current Hemoglobin** (g/dL)
11. **Minimum Hemoglobin** (g/dL)
12. **GAD-7 Score**
13. **PHQ-9 Score**
14. **ANC Visits Completed**
15. **HIV Positive** (boolean)
16. **Thyroid Disorder** (boolean)
17. **RH Negative Blood** (boolean)
18. **Consanguineous Marriage** (boolean)
19. **Previous Pregnancy Complications** (boolean)
20. **Iron Injections Given** (boolean)
21. **Immunizations Complete** (boolean)

### Backend-Calculated Features (14 Features)

The FastAPI backend uses the raw inputs to engineer these additional features before prediction:
1.  **`systolic_bp`**: Parsed from the BP string.
2.  **`diastolic_bp`**: Parsed from the BP string.
3.  **`weight_gain`**: Calculated from `current_weight` - `initial_weight`.
4.  **`weight_gain_per_week`**: Calculated from `weight_gain` / `gestational_age`.
5.  **`inadequate_weight_gain`**: Binary flag if `weight_gain_per_week` < 0.2 kg.
6.  **`BMI`**: Calculated using height and initial weight.
7.  **Weight Categories (`underweight`, `normal_weight`, `obese`)**: Derived from BMI.
8.  **Age Categories (`age_adolescent`, `age_elderly`, `age_very_young`)**: Derived from Age.
9.  **`gravida_parity_ratio`**: Calculated from Gravida and Parity.
10. **Anemia Severity (`anemia_mild`, `anemia_moderate`, `anemia_severe`)**: Derived from current Hemoglobin.
11. **`ever_severe_anemia`**: Binary flag if `min_hemoglobin` < 7.
12. **`inadequate_anc`**: Binary flag if `anc_visits` < 4.
13. **`HEMOGLOBIN_mean`**: Currently uses the `hemoglobin` input as a proxy.
14. All boolean inputs are converted to integers (`0` or `1`).

## Tech Stack & Architecture

| Component      | Technology / Library                                                              |
| :------------- | :-------------------------------------------------------------------------------- |
| **Frontend**   | React Native, Expo, React Navigation, `expo-notifications`, `@react-native-community/datetimepicker` |
| **Backend**    | FastAPI (Python), Pydantic, Uvicorn                                               |
| **ML**         | scikit-learn, pandas, numpy, joblib                                               |
| **Build Tool** | Expo Application Services (EAS) for creating development builds.                  |

### System Architecture Diagram
*(This diagram illustrates the data flow during development)*
```
┌─────────────────────────────────────────────────────────────┐
│                   MOBILE PHONE                              │
├─────────────────────────────────────────────────────────────┤
│ Custom "frontend" App (.apk)                                │
│ (All native code pre-packaged)                              │
└─────────────────────────────────────────────────────────────┘
          ▲ │
 (Fast Refresh & API Calls over Wi-Fi)│ │(Initial connection)
          │ ▼
┌─────────────────────────────────────────────────────────────┐
│                 DEVELOPMENT LAPTOP                            │
├─────────────────────────────────────────────────────────────┤
│ `npx expo start --dev-client` │ `uvicorn backend.main:app --host 0.0.0.0`│
└─────────────────────────────────────────────────────────────┘
```

## Getting Started: How to Run the App

This project uses a **Development Build** (`.apk`) workflow. This is more robust than using the Expo Go app and is necessary due to the inclusion of custom native libraries like the date picker and notifications.

### Prerequisites

-   A pre-built development `.apk` file for the "frontend" app must be installed on your Android phone.
-   Node.js (LTS) and Python 3.8+ installed on your laptop.
-   Your development laptop and mobile phone must be connected to the **same Wi-Fi network**.

### 1. Backend Setup

```bash
# In a terminal, navigate to the project's root directory
cd <project-folder>

# Activate your Python virtual environment
# e.g., source backend/venv/bin/activate

# Run the server from the root directory
# (CRITICAL: use --host 0.0.0.0)
uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```
Your backend is now running and ready to accept connections on port `8000`.

### 2. Frontend Setup

1.  **Find Your Laptop's Local IP Address:** Your mobile app needs this address to communicate with both the backend and the Expo development server.
    -   **On Windows:** Open Command Prompt and run `ipconfig`. Look for the "IPv4 Address".
    -   **On macOS/Linux:** Open a terminal and run `ip a` or `ifconfig`. Look for the `inet` address for your Wi-Fi interface (e.g., `wlan0`).
    -   It will look like `192.168.1.XX` or `10.42.0.XX`.

2.  **Configure the API URL:**
    -   Open the file `frontend/services/apiService.js`.
    -   Update the `API_BASE_URL` with the IP address you found.
    ```javascript
    // Example:
    const API_BASE_URL = 'http://192.168.1.105:8000';
    ```

3.  **Start the Frontend Server:**
    -   In a **new terminal**, navigate to the `frontend` directory.
    -   Run the command to start the server for a development client:
    ```bash
    npx expo start --dev-client
    ```

### 3. Launch and Connect the App

1.  **Open the App:** On your phone, tap the icon for your custom "frontend" app.
2.  **Connect to the Server:** The app will open to a "Development servers" screen. It will search for servers on the network.
    *   If your laptop's server appears automatically, tap on it.
    *   If it does not appear (due to network restrictions like AP Isolation on a hotspot), you must connect manually:
        a. In the Expo terminal on your laptop, find the server URL (it looks like `http://YOUR_IP:8081` or a longer `exp+...` link).
        b. On the app screen, tap **"> Enter URL manually"**.
        c. Type in the server URL (e.g., `http://192.168.1.105:8081`) and tap "Connect".

The app will now load from your development server and is ready for full testing.


---

## Future Enhancements & Project Roadmap

This section outlines the planned evolution of the application, moving from a static prediction tool to a personalized, secure, and data-driven clinical support system.

### 1. Role-Based Authentication & Personalized Access

**Goal:** To introduce a secure login system where healthcare workers (ASHA, ANM, MO) can only view information and recommendations relevant to their role, and to lay the groundwork for patient history.

#### Implementation Strategy:

*   **Backend (FastAPI):**
    1.  **Database Integration:** Add a database (e.g., PostgreSQL with `SQLAlchemy`) to store user credentials.
    2.  **User Model:** Create a `User` database model with fields for `username`, `hashed_password`, and `role` (e.g., "ASHA", "ANM", "MO").
    3.  **Authentication Logic:** Implement password hashing using `passlib`. Create `/login` and `/register` endpoints that issue and verify **JWT (JSON Web Tokens)** upon successful authentication.
    4.  **Protected Endpoints:** Modify the `/predict` endpoint to require a valid JWT. A FastAPI dependency will be created to decode the token, verify the user's identity, and extract their role.

*   **Frontend (React Native):**
    1.  **New Screens:** Create a `LoginScreen` for user authentication.
    2.  **State Management:** Implement a global `AuthContext` using React Context to manage the user's authentication state (token, username, role) throughout the app.
    3.  **Secure Storage:** Use `AsyncStorage` to securely persist the JWT on the device, allowing the user to stay logged in.
    4.  **Protected Navigation:** Update `AppNavigator.js` to conditionally show the `LoginScreen` if no user is authenticated, or the main app stack (Input/Results screens) if they are.
    5.  **Authenticated API Calls:** Update `services/apiService.js` to retrieve the JWT from `AsyncStorage` and include it in the `Authorization: Bearer <token>` header for all protected API requests.

### 2. Personalized Recommendations via SHAP & Generative AI

**Goal:** To replace the current static, rule-based recommendations with highly personalized advice generated by explaining the ML model's decision for each specific patient.

#### Implementation Strategy:

*   **Backend (FastAPI):**
    1.  **Install SHAP Library:** Add `shap` to the project's dependencies (`pip install shap`).
    2.  **SHAP Explainer:** After loading the Random Forest model in `model_loader.py`, create a `shap.TreeExplainer` instance from it.
    3.  **Modify Prediction Workflow:**
        *   In the `/predict` endpoint, after making a prediction, use the explainer to get the SHAP values for that specific patient's feature vector: `explainer.shap_values(feature_vector)`.
        *   Identify the top 3-5 features with the highest absolute SHAP values. These are the primary drivers of the prediction.
    4.  **Generative AI Integration:**
        *   The static `recommendation_engine.py` will be replaced with a new service that calls a Generative AI agent's API (e.g., OpenAI, Google's Gemini, or a private agent).
        *   **Prompt Engineering:** Construct a detailed prompt that includes the user's role, the prediction result, and the key SHAP-derived factors.
            > **Example Prompt:** "You are a clinical assistant. A patient has been classified as **High Risk** with **85%** confidence. The primary factors contributing to this risk are: **high diastolic_bp (95)**, **low hemoglobin (8.2)**, and **advanced maternal age (38)**. Based on this, generate a `short_term` and `long_term` action plan for an **ANM**."
        *   The AI's response will be parsed and formatted to fit the existing `RoleRecommendations` Pydantic model.

*   **Frontend (React Native):**
    *   **No Changes Needed.** A major benefit of this backend-focused approach is that as long as the API continues to return the same JSON structure for the `recommendations` object, the `ResultsScreen.js` and `RoleCard.js` components will display the new, personalized recommendations without any modification.

### 3. Patient History Dashboard

**Goal:** To provide logged-in users with a dashboard to view a list of all their previously assessed patients, allowing for easy tracking and review.

#### Implementation Strategy:

*   **Backend (FastAPI):**
    1.  **New Database Models:** Create `PatientRecord` and `PredictionResult` models in the database.
        *   A `User` will have a one-to-many relationship with `PatientRecord`.
        *   A `PatientRecord` will have a one-to-one relationship with a `PredictionResult`.
    2.  **Data Persistence:** Modify the `/predict` endpoint so that after a prediction is made, it saves the input data and the full prediction response to the database, linked to the authenticated user's ID.
    3.  **New History Endpoint:** Create a new authenticated endpoint, `GET /history`, which retrieves all `PatientRecord` and `PredictionResult` entries associated with the logged-in user.

*   **Frontend (React Native):**
    1.  **New Screen:** Create a `DashboardScreen.js` that will be the main screen after login.
    2.  **New API Service:** Add a `getHistory()` function to `services/apiService.js` to call the new `GET /history` endpoint.
    3.  **Display History:** On the `DashboardScreen`, use a `FlatList` component to display the list of historical assessments. Each item in the list will be a tappable card showing key information (e.g., Patient ID/Name, Date of Assessment, Risk Level).
    4.  **Reuse Results Screen:** When a user taps on a historical assessment, the app will navigate to the `ResultsScreen`, passing the *saved* prediction data from that record as a navigation parameter. This efficiently reuses the existing detailed results view.








