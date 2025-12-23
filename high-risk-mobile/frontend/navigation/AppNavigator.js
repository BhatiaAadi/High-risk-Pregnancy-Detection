import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ScheduleVisitScreen from '../screens/ScheduleVisitScreen';
import InputScreen from '../screens/InputScreen';
import ResultsScreen from '../screens/ResultsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Input">
        <Stack.Screen name="Input" component={InputScreen} options={{ title: 'Risk Assessment' }} />
        <Stack.Screen name="Results" component={ResultsScreen} options={{ title: 'Your Results' }} />
        <Stack.Screen
          name="ScheduleVisit"
          component={ScheduleVisitScreen}
          options={{ title: 'Schedule Visit' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}