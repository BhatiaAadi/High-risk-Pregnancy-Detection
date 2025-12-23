// screens/InputScreen.js
import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, Button, StyleSheet, Switch, Alert, ActivityIndicator } from 'react-native';
import { getPrediction } from '../services/apiservice';

// A simple reusable component for form rows
const FormRow = ({ label, children }) => (
  <View style={styles.formRow}>
    <Text style={styles.label}>{label}</Text>
    {children}
  </View>
);

const ToggleRow = ({ label, value, onValueChange }) => (
  <View style={styles.formRow}>
    <Text style={styles.label}>{label}</Text>
    <Switch value={value} onValueChange={onValueChange} />
  </View>
);

export default function InputScreen({ navigation }) {
  // === STATE MANAGEMENT ===
  // Original state (with weight renamed)
  const [age, setAge] = useState('');
  const [isLoading, setIsLoading] = useState(false); // To show a loading spinner
  const [error, setError] = useState(null);
  const [height, setHeight] = useState('');
  const [initialWeight, setInitialWeight] = useState(''); // Renamed from 'weight'
  const [gravida, setGravida] = useState('');
  const [parity, setParity] = useState('');
  const [abortions, setAbortions] = useState('');
  const [prevComplications, setPrevComplications] = useState(false);
  const [hiv, setHiv] = useState(false);
  const [thyroid, setThyroid] = useState(false);
  const [rhNegative, setRhNegative] = useState(false);
  const [consanguineous, setConsanguineous] = useState(false);
  const [hemoglobin, setHemoglobin] = useState(''); // This is now CURRENT hemoglobin
  const [ancVisits, setAncVisits] = useState('');
  const [ironInjections, setIronInjections] = useState(false);
  const [immunizations, setImmunizations] = useState(false);

  // New state variables
  const [currentWeight, setCurrentWeight] = useState('');
  const [gestationalAge, setGestationalAge] = useState('');
  const [minHemoglobin, setMinHemoglobin] = useState('');
  const [bp, setBp] = useState(''); // e.g., "120/80"
  const [gadScore, setGadScore] = useState('');
  const [phqScore, setPhqScore] = useState('');

  const handleSubmit = async () => {
    // --- 1. Updated Validation ---
    const requiredNumericFields = {
      age, height, initialWeight, currentWeight, gravida, parity, abortions,
      hemoglobin, minHemoglobin, ancVisits, gestationalAge, gadScore, phqScore
    };
  
    for (const [key, value] of Object.entries(requiredNumericFields)) {
      if (value === '' || isNaN(Number(value))) {
        Alert.alert('Validation Error', `Please enter a valid number for ${key}.`);
        return;
      }
    }
  
    if (!bp || !bp.includes('/') || bp.split('/').length !== 2) {
      Alert.alert('Validation Error', 'Please enter Blood Pressure in the format "systolic/diastolic" (e.g., 120/80).');
      return;
    }
    
    // --- 2. Prepare the NEW data payload for the API ---
    // This object structure MUST EXACTLY MATCH the Pydantic 'PredictionRequest' model in your backend.
    const requestData = {
      age: Number(age),
      height: parseFloat(height),
      initial_weight: parseFloat(initialWeight),
      current_weight: parseFloat(currentWeight),
      gravida: Number(gravida),
      parity: Number(parity),
      abortions: Number(abortions),
      hemoglobin: parseFloat(hemoglobin),
      min_hemoglobin: parseFloat(minHemoglobin),
      anc_visits: Number(ancVisits),
      gestational_age: Number(gestationalAge),
      gad_score: Number(gadScore),
      phq_score: Number(phqScore),
      bp: bp, // Send as a string
      // Boolean values are already in the correct format
      hiv_positive: hiv,
      thyroid_disorder: thyroid,
      rh_negative: rhNegative,
      consanguineous_marriage: consanguineous,
      prev_pregnancy_complications: prevComplications,
      iron_injections: ironInjections,
      immunizations_complete: immunizations,
    };
    
    // --- 3. Call the API (This part remains the same) ---
    setIsLoading(true);
    setError(null);
  
    try {
      console.log("Sending data to API:", JSON.stringify(requestData, null, 2)); // For debugging
      const predictionData = await getPrediction(requestData);
      
      navigation.navigate('Results', { predictionData: predictionData });
  
    } catch (err) {
      // Log the detailed error from the API service
      console.error("API call failed:", err);
      Alert.alert('Prediction Failed', err.message || 'Could not connect to the server. Check your network and the server status.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 50 }}>
      <Text style={styles.header}>Demographic & Vitals</Text>
      <FormRow label="Age (years)">
        <TextInput style={styles.input} value={age} onChangeText={setAge} keyboardType="numeric" />
      </FormRow>
      <FormRow label="Height (cm)">
        <TextInput style={styles.input} value={height} onChangeText={setHeight} keyboardType="numeric" />
      </FormRow>
      <FormRow label="Initial Weight (kg)">
        <TextInput style={styles.input} value={initialWeight} onChangeText={setInitialWeight} keyboardType="numeric" />
      </FormRow>
      <FormRow label="Current Weight (kg)">
        <TextInput style={styles.input} value={currentWeight} onChangeText={setCurrentWeight} keyboardType="numeric" />
      </FormRow>
      <FormRow label="Blood Pressure (e.g. 120/80)">
        <TextInput style={styles.input} value={bp} onChangeText={setBp} keyboardType="numbers-and-punctuation" placeholder="120/80" />
      </FormRow>

      <Text style={styles.header}>Pregnancy Details</Text>
      <FormRow label="Gestational Age (weeks)">
        <TextInput style={styles.input} value={gestationalAge} onChangeText={setGestationalAge} keyboardType="numeric" />
      </FormRow>
      <FormRow label="Gravida (Total pregnancies)">
        <TextInput style={styles.input} value={gravida} onChangeText={setGravida} keyboardType="numeric" />
      </FormRow>
      <FormRow label="Parity (Live births)">
        <TextInput style={styles.input} value={parity} onChangeText={setParity} keyboardType="numeric" />
      </FormRow>
      <FormRow label="Abortions">
        <TextInput style={styles.input} value={abortions} onChangeText={setAbortions} keyboardType="numeric" />
      </FormRow>
      <ToggleRow label="Previous Pregnancy Complications" value={prevComplications} onValueChange={setPrevComplications} />

      <Text style={styles.header}>Medical & Mental Health</Text>
      <FormRow label="Current Hemoglobin (g/dL)">
        <TextInput style={styles.input} value={hemoglobin} onChangeText={setHemoglobin} keyboardType="decimal-pad" />
      </FormRow>
      <FormRow label="Minimum Hemoglobin (g/dL)">
        <TextInput style={styles.input} value={minHemoglobin} onChangeText={setMinHemoglobin} keyboardType="decimal-pad" />
      </FormRow>
      <FormRow label="GAD Score(max)">
        <TextInput style={styles.input} value={gadScore} onChangeText={setGadScore} keyboardType="numeric" />
      </FormRow>
      <FormRow label="PHQ Score(max)">
        <TextInput style={styles.input} value={phqScore} onChangeText={setPhqScore} keyboardType="numeric" />
      </FormRow>
      <ToggleRow label="HIV Positive" value={hiv} onValueChange={setHiv} />
      <ToggleRow label="Thyroid Disorder" value={thyroid} onValueChange={setThyroid} />
      <ToggleRow label="RH Negative Blood" value={rhNegative} onValueChange={setRhNegative} />
      <ToggleRow label="Consanguineous Marriage" value={consanguineous} onValueChange={setConsanguineous} />

      <Text style={styles.header}>Prenatal Care</Text>
      <FormRow label="ANC Visits Completed">
        <TextInput style={styles.input} value={ancVisits} onChangeText={setAncVisits} keyboardType="numeric" />
      </FormRow>
      <ToggleRow label="Iron Injections Given" value={ironInjections} onValueChange={setIronInjections} />
      <ToggleRow label="Immunizations Complete" value={immunizations} onValueChange={setImmunizations} />

      <View style={styles.buttonContainer}>
        {isLoading ? (
          <ActivityIndicator size="large" color="#0000ff" />
        ) : (
          <Button title="Get Prediction" onPress={handleSubmit} disabled={isLoading} />
        )}
      </View>
    </ScrollView>
  );
}

// --- (Keep the styles object the same, maybe add some padding to the button container) ---
const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20 },
  header: { fontSize: 18, fontWeight: 'bold', marginTop: 20, marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#ccc', paddingBottom: 5 },
  formRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 15, paddingVertical: 10 },
  label: { fontSize: 16, flex: 1, flexWrap: 'wrap', marginRight: 10 },
  input: { height: 40, borderColor: 'gray', borderWidth: 1, paddingHorizontal: 10, borderRadius: 5, minWidth: 80, textAlign: 'right' },
  buttonContainer: { marginTop: 30, marginBottom: 50 }
});