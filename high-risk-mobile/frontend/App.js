// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.js to start working on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });

// import React from 'react';
// import AppNavigator from './navigation/AppNavigator';

// export default function App() {
//   return <AppNavigator />;
// }

import React, { useEffect } from 'react';
import AppNavigator from './navigation/AppNavigator';
import { registerForPushNotificationsAsync } from './services/notificationService';

export default function App() {
  // Use a side-effect hook to run this code once when the app starts
  useEffect(() => {
    registerForPushNotificationsAsync();
  }, []);

  return <AppNavigator />;
}