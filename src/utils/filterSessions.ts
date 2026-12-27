import type { Category, TutorSession } from '../types/tutoring';

export type CategoryFilter = 'All' | Category;

export function filterSessions(
  sessions: readonly TutorSession[],
  query: string,
  category: CategoryFilter,
): TutorSession[] {
  const term = query.trim().toLowerCase();

  return sessions.filter((session) => {
    const matchesCategory =
      category === 'All' || session.category === category;

    const matchesSearch =
      session.subject.toLowerCase().includes(term) ||
      session.tutor.toLowerCase().includes(term);

    return matchesCategory && matchesSearch;
  });
}