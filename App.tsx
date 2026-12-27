import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';

import SessionCard from './src/components/SessionCard';
import { sessions } from './src/data/sessions';

export default function App() {
  const firstSession = sessions[0];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Sessions
        </Text>
      </View>

      <View style={styles.content}>
        {firstSession && (
          <SessionCard
            session={firstSession}
            booked={false}
            onPress={() =>
              Alert.alert(
                firstSession.subject,
                firstSession.description
              )
            }
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  header: {
    backgroundColor: '#1D1760',
    paddingTop: (StatusBar.currentHeight ?? 48) + 16,
    paddingBottom: 18,
    paddingHorizontal: 20,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  
  content: {
    flex: 1,
    padding: 16,
  },

});