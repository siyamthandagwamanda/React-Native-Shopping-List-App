import { Tabs } from 'expo-router/js-tabs';
import { Text } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from '../redux/store';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Tabs screenOptions={{ headerShown: false }}>
          <Tabs.Screen
            name="index"
            options={{ title: 'List', tabBarIcon: () => <Text>🛒</Text> }}
          />
          <Tabs.Screen
            name="pantry"
            options={{ title: 'Pantry', tabBarIcon: () => <Text>🏠</Text> }}
          />
        </Tabs>
      </PersistGate>
    </Provider>
  );
}