import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, Platform, Alert } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { scheduleNotification, sendInstantNotification } from '../services/notificationService';

export default function ScheduleVisitScreen({ navigation }) {
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === 'ios'); // On iOS, the picker is a modal
    setDate(currentDate);
  };

  const handleSchedule = async () => {
    if (date <= new Date()) {
      Alert.alert("Invalid Date", "Please select a future date for the visit.");
      return;
    }

    try {
      await scheduleNotification({
        date: date,
        title: "👩‍⚕️ Upcoming Visit Reminder",
        body: `You have a scheduled visit today.`,
      });
      // Send an instant confirmation
      await sendInstantNotification({
          title: "✅ Visit Scheduled!",
          body: `Your visit for ${date.toLocaleDateString()} has been confirmed.`
      });
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "Could not schedule the visit.");
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Schedule a Follow-up</Text>
      <View style={styles.pickerContainer}>
        <Text style={styles.label}>Selected Date: {date.toLocaleDateString()}</Text>
        <Button onPress={() => setShowPicker(true)} title="Change Date" />
      </View>
      
      {showPicker && (
        <DateTimePicker
          testID="dateTimePicker"
          value={date}
          mode="date"
          display="default"
          onChange={onChange}
          minimumDate={new Date()} // Prevent picking past dates
        />
      )}

      <Button title="Schedule Visit" onPress={handleSchedule} />
    </View>
  );
}

const styles = StyleSheet.create({ /* ... add styles for container, header, etc. ... */ });