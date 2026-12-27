import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import type {
  RootStackParamList,
} from './types';

import { sessions } from '../data/sessions';

import AppTabs from './AppTabs';

import SessionDetailsScreen from '../screens/SessionDetailsScreen';
import BookSessionScreen from '../screens/BookSessionScreen';

const Stack =
  createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="AppTabs"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1D1760',
        },

        headerTintColor: '#FFFFFF',

        headerTitleStyle: {
          fontSize: 20,
          fontWeight: '700',
        },

        statusBarStyle: 'light',

        contentStyle: {
          backgroundColor: '#F5F6FA',
        },
      }}
    >
      <Stack.Screen
        name="AppTabs"
        component={AppTabs}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="SessionDetails"
        component={SessionDetailsScreen}
        options={({ route }) => ({
          title:
            sessions.find(
              (session) =>
                session.id === route.params.sessionId
            )?.subject ?? 'Session Details',
        })}
      />

      <Stack.Screen
        name="BookSession"
        component={BookSessionScreen}
        options={{
          title: 'Book Session',
          presentation: 'modal',
        }}
      />
    </Stack.Navigator>
  );
}