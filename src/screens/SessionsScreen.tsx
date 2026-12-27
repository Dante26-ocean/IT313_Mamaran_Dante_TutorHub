import { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';

import SessionCard from '../components/SessionCard';
import FilterChip from '../components/FilterChip';

import { sessions } from '../data/sessions';

import {
  filterSessions,
  type CategoryFilter,
} from '../utils/filterSessions';

const categories: CategoryFilter[] = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

export default function SessionsScreen() {
  const [searchText, setSearchText] = useState('');

  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');

  const [sessionData, setSessionData] =
    useState(sessions);

  const [refreshing, setRefreshing] =
    useState(false);

  const filteredSessions = filterSessions(
    sessionData,
    searchText,
    selectedCategory,
  );

  useEffect(() => {
    if (!refreshing) {
      return;
    }

    const timer = setTimeout(() => {
      setSessionData([...sessions]);
      setRefreshing(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [refreshing]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Sessions
        </Text>
      </View>

      <View style={styles.searchSection}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by subject or tutor..."
          placeholderTextColor="#94A3B8"
          value={searchText}
          onChangeText={setSearchText}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          accessibilityLabel="Search tutoring sessions"
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
          keyboardShouldPersistTaps="handled"
        >
          {categories.map((category) => (
            <FilterChip
              key={category}
              label={category}
              selected={selectedCategory === category}
              onPress={() => setSelectedCategory(category)}
            />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredSessions}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        refreshing={refreshing}
        onRefresh={() => setRefreshing(true)}
        ListHeaderComponent={
          <Text style={styles.sessionCount}>
            {filteredSessions.length}{' '}
            {filteredSessions.length === 1
              ? 'session'
              : 'sessions'}{' '}
            available
          </Text>
        }
        renderItem={({ item }) => (
          <SessionCard
            session={item}
            booked={false}
            onPress={() =>
              Alert.alert(
                item.subject,
                `${item.tutor}\n\n${item.description}`,
              )
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No sessions match your search.
            </Text>
          </View>
        }
      />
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
    fontWeight: '700',
  },

  searchSection: {
    paddingTop: 16,
    paddingHorizontal: 16,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E3ED',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    fontSize: 14,
    color: '#1E293B',
  },

  categoryContainer: {
    paddingTop: 14,
    paddingBottom: 12,
  },

  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 30,
    flexGrow: 1,
  },

  sessionCount: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
    marginTop: 4,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },

  emptyText: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
  },
});