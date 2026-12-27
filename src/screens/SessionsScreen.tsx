import { useEffect, useState } from 'react';

import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import SessionCard from '../components/SessionCard';
import FilterChip from '../components/FilterChip';

import { sessions } from '../data/sessions';

import {
  filterSessions,
  type CategoryFilter,
} from '../utils/filterSessions';

import type {
  SessionsProps,
} from '../navigation/types';

const categories: CategoryFilter[] = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

export default function SessionsScreen({
  navigation,
}: SessionsProps) {
  const [query, setQuery] = useState('');

  const [category, setCategory] =
    useState<CategoryFilter>('All');

  const [rows, setRows] = useState(sessions);

  const [refreshing, setRefreshing] =
    useState(false);

  const results = filterSessions(
    rows,
    query,
    category
  );

  useEffect(() => {
    if (!refreshing) {
      return;
    }

    const timer = setTimeout(() => {
      setRows([...sessions]);
      setRefreshing(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [refreshing]);

  return (
    <View style={styles.screen}>
      <View style={styles.filters}>
        <TextInput
          style={styles.search}
          placeholder="Search by subject or tutor..."
          placeholderTextColor="#64748B"
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          accessibilityLabel="Search tutoring sessions"
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.chips}
        >
          {categories.map((label) => (
            <FilterChip
              key={label}
              label={label}
              selected={category === label}
              onPress={() => setCategory(label)}
            />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        refreshing={refreshing}
        onRefresh={() => setRefreshing(true)}
        ListHeaderComponent={
          <Text style={styles.count}>
            {results.length}{' '}
            {results.length === 1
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
              navigation.navigate('SessionDetails', {
                sessionId: item.id,
              })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No sessions match your search.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  filters: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  search: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E3ED',
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#1E293B',
  },

  chips: {
    paddingVertical: 14,
  },

  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    flexGrow: 1,
  },

  count: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },

  empty: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 60,
  },
});