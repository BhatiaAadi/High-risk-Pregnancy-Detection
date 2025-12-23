// frontend/components/RoleCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ActionList = ({ title, actions }) => {
  if (!actions || actions.length === 0) return null;
  return (
    <View style={styles.actionContainer}>
      <Text style={styles.termTitle}>{title}</Text>
      {actions.map((action, index) => (
        <Text key={index} style={styles.actionItem}>• {action}</Text>
      ))}
    </View>
  );
};

export default function RoleCard({ role, data }) {
  return (
    <View style={styles.card}>
      <Text style={styles.roleTitle}>{role}</Text>
      <ActionList title="Short-Term" actions={data.short_term} />
      <ActionList title="Long-Term (via Systematic Notifications)" actions={data.long_term} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10,
  },
  actionContainer: {
    marginBottom: 15,
  },
  termTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 8,
  },
  actionItem: {
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
    marginLeft: 10,
  },
});