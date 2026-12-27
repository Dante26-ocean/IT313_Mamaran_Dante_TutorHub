import {
    View,
    Text,
    Pressable,
    StyleSheet,
    Platform,
} from 'react-native';

import type { TutorSession } from '../types/tutoring';

type SessionCardProps = {
  session: TutorSession;
  booked: boolean;
  onPress: () => void;
};

export default function SessionCard({
  session,
  booked,
  onPress,
}: SessionCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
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

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.subject}>
            {session.subject}
          </Text>

          {booked && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                Booked
              </Text>
            </View>
          )}
        </View>

        <Text style={styles.schedule}>
          {session.category} · {session.day},{' '}
          {session.start_time} - {session.end_time}
        </Text>

        <Text
          style={styles.description}
          numberOfLines={2}
        >
          {session.description}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8EAF2',

    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.08,
        shadowRadius: 5,
      },

      android: {
        elevation: 3,
      },
    }),
  },

  pressed: {
    opacity: 0.75,
  },

  circle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  initial: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },

  content: {
    flex: 1,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },

  subject: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#1D1760',
  },

  schedule: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 6,
  },

  description: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 19,
  },

  badge: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
});