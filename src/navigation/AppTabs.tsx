import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import Ionicons from '@expo/vector-icons/Ionicons';

import type {
  TabParamList,
} from './types';

import SessionsScreen from '../screens/SessionsScreen';
import MyBookingsScreen from '../screens/MyBookingsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator<TabParamList>();

const icons = {
  Sessions: 'book-outline',
  MyBookings: 'calendar-outline',
  Profile: 'person-outline',
} as const;

export default function AppTabs() {
  const bookingCount = 0;

  return (
    <Tab.Navigator
      initialRouteName="Sessions"
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: '#1D1760',
        },

        headerTintColor: '#FFFFFF',

        headerTitleStyle: {
          fontSize: 22,
          fontWeight: '700',
        },

        tabBarActiveTintColor: '#1D1760',

        tabBarInactiveTintColor: '#64748B',

        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E8EAF2',
          paddingTop: 6,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },

        tabBarHideOnKeyboard: true,

        tabBarIcon: ({ size, color }) => (
          <Ionicons
            name={icons[route.name]}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Sessions"
        component={SessionsScreen}
        options={{
          title: 'Sessions',
        }}
      />

      <Tab.Screen
        name="MyBookings"
        component={MyBookingsScreen}
        options={{
          title: 'My Bookings',

          tabBarBadge:
            bookingCount > 0
              ? bookingCount
              : undefined,

          tabBarBadgeStyle: {
            backgroundColor: '#EF4444',
            color: '#FFFFFF',
          },
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
}