import { useMemo } from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { FIELD_COLORS } from '../constants/theme';

export default function CategoryFilter({ categories, selected, onSelect }) {
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.container}
    >
      {categories.map((cat) => {
        const isSelected = cat === selected;
        const color = cat === 'All' ? theme.colors.primary : (FIELD_COLORS[cat] || theme.colors.primary);
        return (
          <TouchableOpacity
            key={cat}
            style={[
              styles.chip,
              isSelected && { backgroundColor: color, borderColor: color },
            ]}
            onPress={() => onSelect(cat)}
            activeOpacity={0.7}
          >
            <Text style={[styles.label, isSelected && styles.labelSelected]}>
              {cat}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    scroll: {
      flexGrow: 0,
      flexShrink: 0,
    },
    container: {
      paddingHorizontal: theme.spacing.md,
      gap: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      alignItems: 'center',
    },
    chip: {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: 6,
      borderRadius: theme.radius.full,
      borderWidth: 1.5,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
      alignSelf: 'center',
    },
    label: {
      ...theme.typography.bodySmall,
      fontWeight: '500',
      color: theme.colors.textSecondary,
    },
    labelSelected: {
      color: '#FFFFFF',
      fontWeight: '600',
    },
  });
}
