import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type {
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import type {
  RootStackParamList,
} from '../navigation/types';

import { sessions } from '../data/sessions';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'BookSession'
>;

export default function BookSessionScreen({
  route,
  navigation,
}: Props) {
  const session = sessions.find(
    (item) => item.id === route.params.sessionId
  );

  if (!session) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>
          Session unavailable.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>
          {session.subject}
        </Text>

        <Text style={styles.label}>
          Tutor
        </Text>

        <Text style={styles.value}>
          {session.tutor}
        </Text>

        <Text style={styles.label}>
          Schedule
        </Text>

        <Text style={styles.value}>
          {session.day}, {session.start_time} - {session.end_time}
        </Text>

        <Text style={styles.label}>
          Room
        </Text>

        <Text style={styles.value}>
          {session.room}
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => navigation.goBack()}
        style={({ pressed }) => [
          styles.closeButton,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.closeButtonText}>
          Close
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 16,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8EAF2',
  },

  title: {
    color: '#1D1760',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },

  label: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 14,
  },

  value: {
    color: '#1E293B',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },

  closeButton: {
    backgroundColor: '#1D1760',
    paddingVertical: 16,
    marginTop: 18,
    borderRadius: 12,
    alignItems: 'center',
  },

  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  pressed: {
    opacity: 0.75,
  },

  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  errorText: {
    fontSize: 16,
    color: '#64748B',
  },
});