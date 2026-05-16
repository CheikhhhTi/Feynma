import { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { FIELD_COLORS, DIFFICULTY_LABELS, FIELD_ICONS } from '../constants/theme';

export default function SubjectCard({ subject, onPress, compact = false }) {
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const fieldColor = FIELD_COLORS[subject.field] || theme.colors.primary;

  if (compact) {
    return (
      <TouchableOpacity style={styles.compactCard} onPress={onPress} activeOpacity={0.8}>
        <View style={[styles.compactAccent, { backgroundColor: fieldColor + '22' }]}>
          <Ionicons name={FIELD_ICONS[subject.field] || 'book'} size={22} color={fieldColor} />
        </View>
        <Text style={styles.compactTitle} numberOfLines={2}>{subject.title}</Text>
        <View style={styles.compactFooter}>
          <DifficultyDots difficulty={subject.difficulty} theme={theme} styles={styles} />
          <View style={[styles.compactBadge, { backgroundColor: fieldColor + '18' }]}>
            <Text style={[styles.compactBadgeText, { color: fieldColor }]} numberOfLines={1}>
              {subject.field}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.header}>
        <View style={[styles.iconBox, { backgroundColor: fieldColor + '1a' }]}>
          <Ionicons name={FIELD_ICONS[subject.field] || 'book'} size={26} color={fieldColor} />
        </View>
        <View style={[styles.fieldBadge, { backgroundColor: fieldColor + '18' }]}>
          <Text style={[styles.fieldText, { color: fieldColor }]}>{subject.field}</Text>
        </View>
      </View>

      <Text style={styles.title} numberOfLines={2}>{subject.title}</Text>

      <Text style={styles.description} numberOfLines={2}>{subject.shortDescription}</Text>

      <View style={styles.footer}>
        <DifficultyDots difficulty={subject.difficulty} theme={theme} styles={styles} />
        {subject.category && (
          <Text style={styles.category} numberOfLines={1}>{subject.category}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

function DifficultyDots({ difficulty, theme, styles }) {
  return (
    <View style={styles.dots}>
      {[1, 2, 3, 4, 5].map((i) => (
        <View
          key={i}
          style={[
            styles.dot,
            { backgroundColor: i <= difficulty ? theme.colors.primary : theme.colors.border },
          ]}
        />
      ))}
    </View>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    // Full card (Home daily challenge)
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.xl,
      padding: theme.spacing.md,
      gap: theme.spacing.sm,
      ...theme.shadow.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    iconBox: {
      width: 44,
      height: 44,
      borderRadius: theme.radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    fieldBadge: {
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: 4,
      borderRadius: theme.radius.full,
    },
    fieldText: {
      ...theme.typography.label,
      fontSize: 11,
    },
    title: {
      ...theme.typography.h4,
      color: theme.colors.text,
      fontSize: 16,
    },
    description: {
      ...theme.typography.bodySmall,
      color: theme.colors.textSecondary,
      lineHeight: 18,
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: theme.spacing.xs,
    },
    dots: {
      flexDirection: 'row',
      gap: 4,
    },
    dot: {
      width: 7,
      height: 7,
      borderRadius: 4,
    },
    category: {
      ...theme.typography.caption,
      color: theme.colors.textTertiary,
      maxWidth: '55%',
    },
    // Compact card (subjects grid — fixed uniform size)
    compactCard: {
      height: 148,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.xl,
      padding: theme.spacing.md,
      justifyContent: 'space-between',
      ...theme.shadow.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    compactAccent: {
      width: 40,
      height: 40,
      borderRadius: theme.radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    compactTitle: {
      ...theme.typography.bodyMedium,
      color: theme.colors.text,
      fontSize: 14,
      fontWeight: '600',
      lineHeight: 19,
      flex: 1,
    },
    compactFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    compactBadge: {
      paddingHorizontal: 7,
      paddingVertical: 3,
      borderRadius: theme.radius.full,
      maxWidth: '55%',
    },
    compactBadgeText: {
      fontSize: 10,
      fontWeight: '700',
      letterSpacing: 0.3,
    },
  });
}
