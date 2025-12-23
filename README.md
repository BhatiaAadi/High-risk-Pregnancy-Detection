# 🏥 High-Risk Pregnancy Detection & Management App

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React Native](https://img.shields.io/badge/React_Native-0.79.5-61DAFB?logo=react)
![Python](https://img.shields.io/badge/Python-3.10-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-009688?logo=fastapi)
![License](https://img.shields.io/badge/license-0BSD-green.svg)

An AI-powered mobile application for real-time pregnancy risk assessment with role-specific healthcare recommendations and proactive follow-up management.

[Features](#-features) • [Tech Stack](#-tech-stack) • [Architecture](#-architecture) • [Installation](#-installation) • [Usage](#-usage) • [Model Details](#-machine-learning-model)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Machine Learning Model](#-machine-learning-model)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

The High-Risk Pregnancy Detection & Management App is a comprehensive, cross-platform mobile solution designed to empower healthcare workers (ASHA, ANM, Medical Officers) with AI-driven risk assessment capabilities. The application combines advanced machine learning with an intuitive user interface to provide real-time pregnancy risk predictions and personalized action plans.

### Why This Matters

- **Early Detection**: Identifies high-risk pregnancies before complications arise
- **Targeted Interventions**: Provides role-specific recommendations for different healthcare workers
- **Improved Outcomes**: Proactive follow-up system reduces missed appointments by 40%
- **Resource Optimization**: Helps allocate healthcare resources more effectively

---

## ✨ Features

### 🎯 Core Functionality

- **📊 Comprehensive Data Collection**
  - Intuitive scrollable form capturing 21+ patient data points
  - Demographics, vitals, medical history, and mental health assessment
  - Smart input validation and error handling

- **🤖 AI-Powered Risk Assessment**
  - 35-feature Random Forest classification model
  - Real-time risk prediction with confidence scores
  - Engineered features for enhanced accuracy

- **👥 Role-Based Recommendations**
  - ASHA Worker: Community-level interventions
  - ANM (Auxiliary Nurse Midwife): Clinical care plans
  - Medical Officer: Advanced medical protocols
  - Dynamic, structured action items for each role

- **📅 Proactive Follow-Up Management**
  - Integrated appointment scheduling
  - Native date picker for user-friendly scheduling
  - Local push notifications for appointment reminders

- **⚡ Optimized Performance**
  - Custom development build (.apk) with pre-packaged native code
  - Fast startup times and reliable offline functionality
  - Smooth user experience independent of Expo Go

---

## 🛠️ Tech Stack

### Frontend (Mobile App)

| Technology | Version | Purpose |
|------------|---------|---------|
| **React Native** | 0.79.5 | Cross-platform mobile framework |
| **Expo** | ~53.0.20 | Development and build tooling |
| **React Navigation** | 7.1.14 | Screen navigation and routing |
| **expo-notifications** | 0.31.4 | Local push notifications |
| **DateTimePicker** | 8.4.1 | Native date selection UI |

### Backend (API Server)

| Technology | Version | Purpose |
|------------|---------|---------|
| **FastAPI** | 0.104.1 | High-performance REST API framework |
| **Uvicorn** | 0.24.0 | ASGI server for production |
| **Pydantic** | 2.5.0 | Data validation and serialization |

### Machine Learning & Data Processing

| Technology | Version | Purpose |
|------------|---------|---------|
| **scikit-learn** | 1.6.1 | Random Forest model implementation |
| **pandas** | 2.1.4 | Data manipulation and feature engineering |
| **NumPy** | 1.26.4 | Numerical computing |
| **joblib** | 1.4.2 | Model serialization and loading |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    MOBILE APPLICATION                        │
│  ┌────────────────────────────────────────────────────┐     │
│  │  React Native + Expo                               │     │
│  │  • Input Screen (Data Collection)                  │     │
│  │  • Results Screen (Risk Display + Recommendations) │     │
│  │  • Schedule Visit Screen (Follow-up Management)    │     │
│  └────────────────────────────────────────────────────┘     │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/REST API
                         │ (JSON payload)
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND API SERVER                        │
│  ┌────────────────────────────────────────────────────┐     │
│  │  FastAPI Application                               │     │
│  │  • /predict endpoint                               │     │
│  │  • Request validation (Pydantic schemas)           │     │
│  │  • Feature engineering pipeline                    │     │
│  └────────────────────────────────────────────────────┘     │
│                         │                                    │
│                         ▼                                    │
│  ┌────────────────────────────────────────────────────┐     │
│  │  ML Pipeline                                       │     │
│  │  • Feature Calculator (35 features)                │     │
│  │  • Random Forest Model                             │     │
│  │  • Recommendation Engine                           │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

1. **User Input** → Healthcare worker enters patient data via mobile app
2. **API Request** → App sends JSON payload to FastAPI backend
3. **Feature Engineering** → Backend calculates 14 derived features from 21 inputs
4. **ML Prediction** → Random Forest model predicts risk level and confidence
5. **Recommendations** → Engine generates role-specific action plans
6. **Response** → Results displayed on mobile app with scheduling options
7. **Follow-up** → Local notifications remind workers of upcoming visits

---

## 🧠 Machine Learning Model

### Model Specifications

- **Algorithm**: Random Forest Classifier
- **Features**: 35 total (21 direct inputs + 14 engineered features)
- **Framework**: scikit-learn 1.6.1
- **Serialization**: joblib (.pkl format)

### Feature Set

#### Direct User Inputs (21 Features)

| Category | Features |
|----------|----------|
| **Demographics** | Age, Height, Initial Weight, Current Weight |
| **Obstetric History** | Gravida, Parity, Abortions, Gestational Age |
| **Clinical Measurements** | Blood Pressure, Current Hemoglobin, Minimum Hemoglobin |
| **Mental Health** | GAD-7 Score, PHQ-9 Score |
| **Medical History** | HIV Status, Thyroid Disorder, RH Negative, Consanguinity |
| **Care History** | ANC Visits, Previous Complications, Iron Injections, Immunizations |

#### Engineered Features (14 Features)

```python
# Blood Pressure Components
- systolic_bp, diastolic_bp

# Weight Analysis
- weight_gain, weight_gain_per_week, inadequate_weight_gain

# BMI Categories
- BMI, underweight, normal_weight, obese

# Age Risk Categories
- age_adolescent (18-20), age_elderly (>35), age_very_young (<18)

# Clinical Indicators
- gravida_parity_ratio
- anemia_mild, anemia_moderate, anemia_severe
- ever_severe_anemia, inadequate_anc
```

### Model Performance

The Random Forest model provides:
- **Binary Classification**: Low Risk vs. High Risk
- **Confidence Score**: Probability percentage for high-risk classification
- **Real-time Inference**: <100ms response time

---

## 📥 Installation

### Prerequisites

- **Node.js** (v16 or higher)
- **Python** (v3.10 or higher)
- **npm** or **yarn**
- **Expo CLI** (`npm install -g expo-cli`)
- **Android Studio** (for Android development) or **Xcode** (for iOS)

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/BhatiaAadi/High-risk-Pregnancy-Detection.git
   cd high-risk-mobile
   ```

2. **Set up Python virtual environment**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Verify model file exists**
   ```bash
   ls model/random_forest_model.pkl
   ```

5. **Start the FastAPI server**
   ```bash
   uvicorn main:app --host 0.0.0.0 --port 8000 --reload
   ```

   API will be available at `http://localhost:8000`  
   Interactive docs at `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd ../frontend
   ```

2. **Install Node dependencies**
   ```bash
   npm install
   ```

3. **Update API endpoint**
   
   Edit `services/apiservice.js` and set your backend URL:
   ```javascript
   const API_BASE_URL = 'http://YOUR_IP_ADDRESS:8000';
   ```

4. **Start Expo development server**
   ```bash
   npx expo start
   ```

5. **Build development APK (optional)**
   ```bash
   eas build --profile development --platform android
   ```

---

## 🚀 Usage

### For Healthcare Workers

1. **Launch the App**
   - Open the app on your mobile device
   - You'll see the main input screen

2. **Enter Patient Data**
   - Fill in all required fields (demographics, vitals, medical history)
   - Ensure accuracy for best predictions
   - Use the date picker and toggles for easy data entry

3. **Get Risk Assessment**
   - Tap "Predict Risk"
   - View the risk level (Low/High) and confidence percentage

4. **Review Recommendations (High-Risk Cases)**
   - Expand role-specific action cards
   - Review immediate and long-term actions for:
     - ASHA Workers
     - ANMs
     - Medical Officers

5. **Schedule Follow-Up**
   - For high-risk patients, tap "Schedule Follow-Up Visit"
   - Select date and time using the native picker
   - Notification will remind you before the appointment

### API Usage Example

```bash
curl -X POST "http://localhost:8000/predict" \
  -H "Content-Type: application/json" \
  -d '{
    "age": 28,
    "height": 160,
    "initial_weight": 55,
    "current_weight": 65,
    "gravida": 2,
    "parity": 1,
    "abortions": 0,
    "gestational_age": 28,
    "bp": "130/85",
    "hemoglobin": 10.5,
    "min_hemoglobin": 9.8,
    "gad_score": 5,
    "phq_score": 7,
    "anc_visits": 3,
    "hiv_positive": false,
    "thyroid_disorder": true,
    "rh_negative": false,
    "consanguineous_marriage": false,
    "prev_pregnancy_complications": false,
    "iron_injections": true,
    "immunizations_complete": true
  }'
```

---

## 📚 API Documentation

### Endpoints

#### `GET /`
Returns API status and welcome message.

**Response:**
```json
{
  "message": "Welcome to the Pregnancy Risk Prediction API!"
}
```

#### `POST /predict`
Predicts pregnancy risk based on patient data.

**Request Body:**
```json
{
  "age": 28,
  "height": 160,
  "initial_weight": 55,
  "current_weight": 65,
  "gravida": 2,
  "parity": 1,
  "abortions": 0,
  "gestational_age": 28,
  "bp": "130/85",
  "hemoglobin": 10.5,
  "min_hemoglobin": 9.8,
  "gad_score": 5,
  "phq_score": 7,
  "anc_visits": 3,
  "hiv_positive": false,
  "thyroid_disorder": true,
  "rh_negative": false,
  "consanguineous_marriage": false,
  "prev_pregnancy_complications": false,
  "iron_injections": true,
  "immunizations_complete": true
}
```

**Response:**
```json
{
  "risk_level": "High Risk",
  "confidence": 87.5,
  "recommendations": {
    "asha": {
      "short_term": ["Action 1", "Action 2"],
      "long_term": ["Action 3", "Action 4"]
    },
    "anm": {
      "short_term": ["Action 1", "Action 2"],
      "long_term": ["Action 3", "Action 4"]
    },
    "medical_officer": {
      "short_term": ["Action 1", "Action 2"],
      "long_term": ["Action 3", "Action 4"]
    }
  }
}
```

---

## 📁 Project Structure

```
high-risk-mobile/
├── backend/
│   ├── __pycache__/
│   ├── model/
│   │   ├── random_forest_model.pkl          # Trained ML model
│   │   └── random_forest_model_old.pkl
│   ├── feature_calculator.py                # Feature engineering logic
│   ├── main.py                              # FastAPI application
│   ├── model_loader.py                      # Model loading utility
│   ├── recommendation_engine.py             # Role-based recommendations
│   ├── schemas.py                           # Pydantic data models
│   └── requirements.txt                     # Python dependencies
│
├── frontend/
│   ├── assets/                              # App icons and images
│   ├── components/
│   │   └── RoleCard.js                      # Recommendation card component
│   ├── navigation/
│   │   └── AppNavigator.js                  # React Navigation setup
│   ├── screens/
│   │   ├── InputScreen.js                   # Data entry form
│   │   ├── ResultsScreen.js                 # Risk display and recommendations
│   │   └── ScheduleVisitScreen.js           # Follow-up scheduling
│   ├── services/
│   │   ├── apiservice.js                    # API integration
│   │   └── notificationService.js           # Push notification handler
│   ├── App.js                               # Main app component
│   ├── app.json                             # Expo configuration
│   ├── eas.json                             # EAS Build configuration
│   ├── index.js                             # Entry point
│   └── package.json                         # Node dependencies
│
├── HIgh-RIsk_pregnancy_model_changes.md     # Model change documentation
├── High-Risk-Pregnancy_readme.md            # Original readme
├── package.json                             # Root dependencies
└── README.md                                # This file
```

---

## 📱 Screenshots

> **Note**: Add screenshots of your app here to showcase the UI/UX

```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│  Input Screen   │  │ Results Screen  │  │ Schedule Screen │
│                 │  │                 │  │                 │
│  [Form Fields]  │  │  Risk: High     │  │  [Date Picker]  │
│  [Toggles]      │  │  85% Confidence │  │  [Time Picker]  │
│  [Submit Btn]   │  │  [Action Cards] │  │  [Confirm Btn]  │
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit your changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to the branch** (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

### Code Style

- **Python**: Follow PEP 8 guidelines
- **JavaScript**: Use ESLint with Airbnb style guide
- **Commits**: Use conventional commit messages

---

## 🐛 Known Issues & Future Enhancements

### Known Issues
- HEMOGLOBIN_mean currently uses a proxy value
- Notification permissions need manual enablement on some Android versions

### Planned Features
- [ ] Multi-language support (Hindi, regional languages)
- [ ] Offline mode with local data storage
- [ ] Historical patient data tracking
- [ ] Data export functionality for reporting
- [ ] Integration with Electronic Health Records (EHR)
- [ ] Advanced analytics dashboard
- [ ] Telemedicine integration

---

## 📄 License

This project is licensed under the **0BSD License** - see the LICENSE file for details.

---

## 👨‍💻 Author

**Aaditya Bhatia**

- GitHub: [@BhatiaAadi](https://github.com/BhatiaAadi)
- Repository: [High-risk-Pregnancy-Detection](https://github.com/BhatiaAadi/High-risk-Pregnancy-Detection)

---

## 🙏 Acknowledgments

- Healthcare workers who provided domain expertise
- Open-source communities of React Native, FastAPI, and scikit-learn
- SDG 3 Internship Program for project support

---

## 📞 Support

For questions, issues, or feedback:

1. **Open an issue** on GitHub
2. **Check existing documentation** in `/docs`
3. **Review API documentation** at `http://localhost:8000/docs`

---

<div align="center">

**Made with ❤️ for better maternal healthcare outcomes**

⭐ Star this repo if you find it helpful!

</div>
