import {
  Pressable,
  ScrollView,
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
  'SessionDetails'
>;

export default function SessionDetailsScreen({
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
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        <View
          style={[
            styles.circle,
            { backgroundColor: session.color },
          ]}
        >
          <Text style={styles.initial}>
            {session.subject.charAt(0)}
          </Text>
        </View>

        <Text style={styles.title}>
          {session.subject}
        </Text>

        <Text style={styles.category}>
          {session.category} · {session.seats} seats
        </Text>

        <Text style={styles.description}>
          {session.description}
        </Text>

        <View style={styles.divider} />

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
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
        ]}
        onPress={() =>
          navigation.navigate('BookSession', {
            sessionId: session.id,
          })
        }
      >
        <Text style={styles.buttonText}>
          Book Session
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  content: {
    padding: 16,
    paddingBottom: 32,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8EAF2',
  },

  circle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 14,
  },

  initial: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 30,
  },

  title: {
    color: '#1D1760',
    fontSize: 22,
    textAlign: 'center',
    fontWeight: '700',
  },

  category: {
    color: '#64748B',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 6,
  },

  description: {
    color: '#475569',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 20,
  },

  divider: {
    height: 1,
    backgroundColor: '#E8EAF2',
    marginTop: 20,
  },

  label: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 18,
  },

  value: {
    color: '#1E293B',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },

  button: {
    backgroundColor: '#1D1760',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 18,
    alignItems: 'center',
  },

  buttonText: {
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