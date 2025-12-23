import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// This must be called ONCE when the app starts to set notification behavior.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// 1. Function to ask for permissions
export async function registerForPushNotificationsAsync() {
  let token;
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== 'granted') {
    alert('Failed to get permissions for notifications!');
    return;
  }
  // Note: For local notifications, we don't need the push token, but this is
  // where you would get it for push notifications:
  // token = (await Notifications.getExpoPushTokenAsync()).data;
  
  return token; // Will be undefined for local-only, which is fine.
}

// 2. Function to schedule a future notification
export async function scheduleNotification({ date, title, body }) {
  const trigger = new Date(date);
  // For testing, you can schedule it for the near future:
  // const trigger = new Date(Date.now() + 5 * 1000); // 5 seconds from now
  
  const notificationId = await Notifications.scheduleNotificationAsync({
    content: {
      title: title,
      body: body,
      data: { date: date.toISOString() }, // Attach original data
    },
    trigger,
  });
  return notificationId;
}

// 3. Function to send an immediate confirmation notification
export async function sendInstantNotification({ title, body }) {
    await Notifications.scheduleNotificationAsync({
        content: { title, body },
        trigger: null, // trigger: null sends it immediately
    });
}

// 4. Function to get all scheduled notifications
export async function getAllScheduledNotifications() {
    return await Notifications.getAllScheduledNotificationsAsync();
}