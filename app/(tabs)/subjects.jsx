import { useState, useMemo } from 'react';
import {
  View, Text, FlatList, TextInput, StyleSheet, TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSubjects } from '../../hooks/useSubjects';
import { useTheme } from '../../contexts/ThemeContext';
import SubjectCard from '../../components/SubjectCard';
import CategoryFilter from '../../components/CategoryFilter';

export default function SubjectsScreen() {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [search, setSearch] = useState('');
  const [selectedField, setSelectedField] = useState('All');
  const { subjects, fields } = useSubjects();

  const filtered = useMemo(() => {
    return subjects.filter((s) => {
      const matchesField = selectedField === 'All' || s.field === selectedField;
      const matchesSearch =
        !search ||
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.field.toLowerCase().includes(search.toLowerCase()) ||
        s.category?.toLowerCase().includes(search.toLowerCase());
      return matchesField && matchesSearch;
    });
  }, [search, selectedField, subjects]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Subjects</Text>
        <Text style={styles.count}>{filtered.length} subjects</Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={16} color={theme.colors.textTertiary} style={{ marginRight: theme.spacing.sm }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search subjects..."
          placeholderTextColor={theme.colors.textTertiary}
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
          autoCorrect={false}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')} style={styles.clearBtn}>
            <Ionicons name="close" size={16} color={theme.colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      <CategoryFilter
        categories={fields}
        selected={selectedField}
        onSelect={setSelectedField}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <SubjectCard
              subject={item}
              onPress={() => router.push(`/subject/${item.id}`)}
              compact
            />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search" size={40} color={theme.colors.textTertiary} />
            <Text style={styles.emptyText}>No subjects found for "{search}"</Text>
            <TouchableOpacity onPress={() => { setSearch(''); setSelectedField('All'); }}>
              <Text style={styles.clearSearch}>Clear filters</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      paddingHorizontal: theme.spacing.md,
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.sm,
    },
    title: { ...theme.typography.h2, color: theme.colors.text },
    count: { ...theme.typography.bodySmall, color: theme.colors.textSecondary },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      marginHorizontal: theme.spacing.md,
      marginBottom: theme.spacing.sm,
      borderRadius: theme.radius.lg,
      paddingHorizontal: theme.spacing.md,
      borderWidth: 1.5,
      borderColor: theme.colors.border,
      height: 48,
    },
    searchInput: { flex: 1, ...theme.typography.body, color: theme.colors.text },
    clearBtn: { padding: theme.spacing.xs },
    grid: { padding: theme.spacing.md, paddingBottom: theme.spacing.xxl, gap: theme.spacing.sm },
    row: { gap: theme.spacing.sm, justifyContent: 'space-between' },
    cardWrapper: { flex: 1 },
    empty: { alignItems: 'center', paddingTop: theme.spacing.xxl, gap: theme.spacing.sm },
    emptyText: { ...theme.typography.body, color: theme.colors.textSecondary, textAlign: 'center' },
    clearSearch: { ...theme.typography.body, color: theme.colors.primary, fontWeight: '600' },
  });
}
