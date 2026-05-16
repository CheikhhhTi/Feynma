import { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

function getRatingConfig(colors) {
  return {
    good: { label: 'Good', color: colors.success, bg: colors.successLight, iconName: 'checkmark' },
    needs_work: { label: 'Needs Work', color: colors.warning, bg: colors.warningLight, iconName: 'remove' },
    poor: { label: 'Poor', color: colors.error, bg: colors.errorLight, iconName: 'close' },
  };
}

export function RatingRow({ label, rating, comment }) {
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const config = getRatingConfig(theme.colors)[rating] || getRatingConfig(theme.colors).needs_work;
  return (
    <View style={styles.ratingRow}>
      <View style={styles.ratingHeader}>
        <Text style={styles.ratingLabel}>{label}</Text>
        <View style={[styles.ratingBadge, { backgroundColor: config.bg }]}>
          <Ionicons name={config.iconName} size={11} color={config.color} />
          <Text style={[styles.ratingBadgeText, { color: config.color }]}>{config.label}</Text>
        </View>
      </View>
      {comment && <Text style={styles.ratingComment}>{comment}</Text>}
    </View>
  );
}

export function TipsCard({ tips }) {
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  if (!tips?.length) return null;
  return (
    <View style={styles.card}>
      <View style={styles.cardTitleRow}>
        <Ionicons name="bulb" size={16} color={theme.colors.text} />
        <Text style={styles.cardTitle}>Tips to Improve</Text>
      </View>
      {tips.map((tip, i) => (
        <View key={i} style={styles.tipRow}>
          <Text style={styles.tipBullet}>{i + 1}</Text>
          <Text style={styles.tipText}>{tip}</Text>
        </View>
      ))}
    </View>
  );
}

export function MissingConceptsCard({ concepts }) {
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  if (!concepts?.length) return null;
  return (
    <View style={[styles.card, { backgroundColor: theme.colors.warningLight }]}>
      <View style={styles.cardTitleRow}>
        <Ionicons name="clipboard" size={16} color={theme.colors.text} />
        <Text style={styles.cardTitle}>Concepts to Include</Text>
      </View>
      {concepts.map((c, i) => (
        <View key={i} style={styles.tipRow}>
          <Text style={styles.tipBullet}>•</Text>
          <Text style={styles.tipText}>{c}</Text>
        </View>
      ))}
    </View>
  );
}

export function FeedbackSummaryCard({ feedback }) {
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  if (!feedback) return null;
  return (
    <View style={styles.summaryCard}>
      <Text style={styles.summaryText}>{feedback}</Text>
    </View>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.md,
      ...theme.shadow.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    cardTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.md,
    },
    cardTitle: {
      ...theme.typography.h4,
      color: theme.colors.text,
      fontSize: 15,
    },
    ratingRow: {
      marginBottom: theme.spacing.md,
      paddingBottom: theme.spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.divider,
    },
    ratingHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.spacing.xs,
    },
    ratingLabel: {
      ...theme.typography.bodyMedium,
      color: theme.colors.text,
    },
    ratingBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 3,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: 3,
      borderRadius: theme.radius.full,
    },
    ratingBadgeText: {
      ...theme.typography.caption,
      fontWeight: '700',
    },
    ratingComment: {
      ...theme.typography.bodySmall,
      color: theme.colors.textSecondary,
      lineHeight: 18,
    },
    tipRow: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.sm,
    },
    tipBullet: {
      ...theme.typography.bodySmall,
      color: theme.colors.primary,
      fontWeight: '700',
      minWidth: 16,
    },
    tipText: {
      ...theme.typography.bodySmall,
      color: theme.colors.text,
      flex: 1,
      lineHeight: 20,
    },
    summaryCard: {
      backgroundColor: theme.colors.primaryLight,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.md,
      borderLeftWidth: 3,
      borderLeftColor: theme.colors.primary,
    },
    summaryText: {
      ...theme.typography.body,
      color: theme.colors.text,
      lineHeight: 24,
      fontStyle: 'italic',
    },
  });
}
