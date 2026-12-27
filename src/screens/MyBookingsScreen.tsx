import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type {
  BottomTabScreenProps,
} from '@react-navigation/bottom-tabs';

import type {
  TabParamList,
} from '../navigation/types';

type Props = BottomTabScreenProps<
  TabParamList,
  'MyBookings'
>;

export default function MyBookingsScreen({
  navigation,
}: Props) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>
        No bookings yet
      </Text>

      <Text style={styles.description}>
        Your booked tutoring sessions will appear here.
      </Text>

      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.navigate('Sessions')}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.buttonText}>
          Browse Sessions
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F6FA',
    paddingHorizontal: 24,
  },

  title: {
    color: '#1D1760',
    fontSize: 20,
    fontWeight: '700',
  },

  description: {
    color: '#64748B',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 21,
  },

  button: {
    marginTop: 20,
    backgroundColor: '#1D1760',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },

  pressed: {
    opacity: 0.75,
  },
});