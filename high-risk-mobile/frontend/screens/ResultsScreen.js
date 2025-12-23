import React from 'react';
import { View, Text, StyleSheet, Button, ScrollView } from 'react-native';
import RoleCard from '../components/RoleCard';

// A simple component to make our result items look nice
const ResultItem = ({ label, value, isRisk = false }) => (
  <View style={styles.resultItem}>
    <Text style={styles.label}>{label}</Text>
    <Text style={[styles.value, isRisk && (value === 'High Risk' ? styles.highRisk : styles.lowRisk)]}>
      {value}
    </Text>
  </View>
);

export default function ResultsScreen({ route, navigation }) {
  // React Navigation passes the data we sent in the 'route.params' object.
  // We get our predictionData from there.
  const { predictionData } = route.params;

  // This is a "guard clause". If for some reason we navigate here without data,
  // it shows an error instead of crashing the app.
  if (!predictionData) {
    return (
      <View style={styles.container}>
        <Text>No prediction data available.</Text>
      </View>
    );
  }

  const roles = Object.keys(predictionData.recommendations);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.header}>Prediction Summary</Text>
        <ResultItem
          label="Risk Level"
          value={predictionData.high_risk ? 'High Risk' : 'Low Risk'}
          isRisk={true}
        />
        <ResultItem
          label="Risk Percentage"
          value={`${predictionData.risk_percentage}%`}
        />
      </View>

      {/* Conditionally render the recommendations section */}
      {predictionData.high_risk && roles.length > 0 && (
        <View>
          <Text style={styles.sectionHeader}>Recommendations</Text>
          {roles.map(role => (
            <RoleCard
              key={role}
              role={role}
              data={predictionData.recommendations[role]}
            />
          ))}
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.header}>Next Steps</Text>
        <Text style={styles.nextStepsText}>{predictionData.next_steps}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Start New Assessment" onPress={() => navigation.popToTop()} />
      </View>
      {predictionData.high_risk && (
        <View style={styles.buttonContainer}>
          <Button
            title="Schedule Follow-up Visit"
            onPress={() => navigation.navigate('ScheduleVisit')}
            color="#f0ad4e" // An orange color to make it stand out
          />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    padding: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  sectionHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 15,
    marginTop: 10,
  },
  resultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: {
    fontSize: 16,
    color: '#555',
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  highRisk: {
    color: '#d9534f', // Red for high risk
  },
  lowRisk: {
    color: '#5cb85c', // Green for low risk
  },
  recommendationItem: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    lineHeight: 22,
  },
  nextStepsText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
  buttonContainer: {
    marginTop: 10,
    marginBottom: 40,
  },
});