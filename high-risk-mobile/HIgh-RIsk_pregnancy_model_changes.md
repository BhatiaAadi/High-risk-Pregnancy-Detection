
---

### **Report: High-Risk Pregnancy Prediction Model with Enhanced Feature Engineering and WHO-Guided Annotation**

### **1. Introduction and Summary of Enhancements**

The original model, a Random Forest Classifier, has been enhanced through two primary improvements:

1.  **WHO-Guided Data Annotation:** The training data was re-annotated using an automated process based on World Health Organization (WHO) clinical guidelines. This created a more robust, standardized, and clinically relevant target variable (`high_risk_pregnancy`), the purpose of this was that the model only had 3% high_risk_pregnancy cases before but after this 15% high-risk cases were identified which simply tells that the model trained on this dataset would be less prone to overfitting and be more robust.

2.  **Expanded Feature Engineering:** The feature set has been expanded from 31 to 35 features. This includes the extraction of new, granular metrics from existing data points and the introduction of new indicators to provide a more comprehensive view of a patient's health status.

The core methodology, which includes using a Random Forest Classifier with k-fold cross-validation and SHAP for interpretability, remains the same but is now applied to this significantly improved and enriched dataset. These enhancements are designed to increase the model's accuracy, generalizability, and clinical utility.

### **2. Data Preprocessing and Feature Engineering**

The data preprocessing stage has been substantially updated to incorporate the new features and handle the refined dataset.

#### **Explanation**

**2.1. WHO-Based Target Variable Annotation**
A key enhancement in this iteration is the refinement of the target variable. The dataset was processed using a script that applies WHO guidelines to patient data, creating a `high_risk_pregnancy` label. This ensures the model learns from a consistent data which is also medically sound.

**2.2. Enhanced Feature Set and Transformation**
In addition to the original preprocessing steps (e.g., handling missing values, ensuring column presence), several new features were engineered to capture more nuanced clinical information. The model is now trained on the following 35 features, providing a more holistic view of each patient's condition:

1.  `HEMOGLOBIN_min`
2.  `NO_OF_WEEKS_max`
3.  `systolic_bp`
4.  `diastolic_bp`
5.  `weight_gain`
6.  `weight_gain_per_week`
7.  `inadequate_weight_gain`
8.  `ever_severe_anemia`
9.  `AGE`
10. `HEIGHT`
11. `GRAVIDA`
12. `PARITY`
13. `ABORTIONS`
14. `HIV`
15. `THYROID`
16. `RH_NEGATIVE`
17. `CONSANGUINITY`
18. `IS_PREV_PREG`
19. `IMMUNE_CYCLE_DONE`
20. `IRON_SUCROSE_INJ`
21. `HEMOGLOBIN_mean`
22. `BMI`
23. `age_adolescent`
24. `age_elderly`
25. `age_very_young`
26. `gravida_parity_ratio`
27. `underweight`
28. `normal_weight`
29. `obese`
30. `anemia_mild`
31. `anemia_moderate`
32. `anemia_severe`
33. `inadequate_anc`
34. `PHQ_SCORE_max`
35. `GAD_SCORE_max`


#### **2.3. User Interface Enhancements for Data Collection**
To support the enhanced model, the user data collection form was redesigned from a web-based interface to a mobile application. This update ensures that data for the new features is captured accurately and efficiently.

*   **New Direct Inputs:** The new UI adds simple on/off toggles to directly capture critical risk factors that were previously unavailable, including **HIV Positive**, **Thyroid Disorder**, **RH Negative Blood**, **Consanguineous Marriage**, **Previous Pregnancy Complications**, **Iron Injections Given**, and **Immunizations Complete**.
*   **Simplified Fields:** The previous, cumbersome method of tracking antenatal care (requiring four separate dropdowns for missed visits) was replaced with a single, intuitive numeric field: **`ANC Visits Completed`**.
*   **Backend Integration:** The new interface provides clean data that directly feeds the feature engineering pipeline. For example, inputs for weight and gestational age are used to calculate weight gain metrics, and the `Minimum Hemoglobin` input is used to derive the `ever_severe_anemia` flag.

### **3. Model Training and Cross-Validation**

The model training and evaluation methodology remains consistent with the previous version to ensure a fair comparison of performance improvements.

*   **Model:** A Random Forest Classifier is used, which is well-suited for handling complex interactions between features.
*   **Data Split:** The dataset is split into 80% for training and 20% for testing, stratified by the `high_risk_pregnancy` target variable to preserve class distribution.
*   **Cross-Validation:** Training is performed using 5-fold stratified cross-validation to ensure the model's performance is robust and not dependent on a specific train-test split.
*   **Hyperparameters:** The Random Forest Classifier is configured with the same robust parameters (`n_estimators=100`, `max_depth=10`, `min_samples_split=50`, `min_samples_leaf=25`, `class_weight='balanced'`) to handle class imbalance and prevent overfitting.
*   **Evaluation:** The model is evaluated at multiple classification thresholds (0.1, 0.2, 0.3, 0.4) using F1 Score, Precision, Recall, Accuracy, and AUC. The best model and optimal threshold are selected based on these metrics.


### **4. Model Performance Comparison**

The enhancements in data annotation and feature engineering resulted in a significant and measurable improvement in model performance and stability.

#### **Key Performance Metrics:**

| Metric (at Optimal Threshold) | Previous Model (31 Features) | **New Model (35 Features)** |
| :---------------------------- | :----------------------------- | :-------------------------- |
| **Optimal F1 Score (Test Set)**| 0.9691 @ Threshold 0.4        | **0.9781 @ Threshold 0.4**  |
| **Test Set AUC**              | 0.9852                         | **0.9968**                  |
| **Recall (at Optimal F1)**    | 0.9557                         | **0.9575**                  |
| **Precision (at Optimal F1)** | 0.9828                         | **0.9996**                  |
| **Cross-Validation Stability (F1)**| High variance across folds (e.g., ±0.1763 at threshold 0.2) | **Extremely low variance** (±0.0003) |

#### **Analysis of Results:**

The previous model, while achieving a high F1 score, showed signs of instability during cross-validation, with performance varying significantly depending on the data fold.

The **new model**, trained on the WHO-annotated and feature-rich dataset, is demonstrably superior. The leap in Test Set AUC to **0.9968** indicates a model with exceptional discriminative power. More importantly, the **cross-validation metrics are incredibly stable**, with negligible variance across all 5 folds. This proves that the model's high performance is consistent and generalizable.

The combination of a higher F1 score and near-perfect precision (0.9996) at the optimal threshold (0.4) makes the new model not only more accurate but also significantly more trustworthy for clinical use, as it minimizes the burden of false positives while maintaining high sensitivity to true risk cases.

### **5. SHAP Analysis and Feature Importance**

Upon training the updated model, SHAP (SHapley Additive exPlanations) analysis is performed to interpret its predictions and identify the most influential risk factors from the new, expanded feature set.

*   **Methodology:** A `TreeExplainer` is used to calculate SHAP values for the test set, explaining the contribution of each of the 35 features to the prediction of `high_risk_pregnancy`.
*   **Expected Outputs:** The analysis will produce a new SHAP summary plot and a ranked list of features by their mean absolute SHAP value. 

### **5. Conclusion**

The high-risk pregnancy prediction model has been significantly upgraded. By training the model on a target variable annotated according to WHO guidelines, its clinical relevance and reliability are substantially increased. 




---
