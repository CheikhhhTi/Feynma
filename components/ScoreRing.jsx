import { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

function getScoreColor(score, colors) {
  if (score >= 80) return colors.success;
  if (score >= 65) return colors.secondary;
  if (score >= 50) return colors.warning;
  return colors.error;
}

function getScoreLabel(score, passed) {
  if (!passed) {
    if (score < 30) return 'Keep Practicing';
    return 'Almost There';
  }
  if (score >= 90) return 'Excellent!';
  if (score >= 80) return 'Great Job!';
  return 'Well Done!';
}

export default function ScoreRing({ score, passed, size = 140 }) {
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const color = getScoreColor(score, theme.colors);
  const label = getScoreLabel(score, passed);

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.ring,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: color,
            borderWidth: size * 0.06,
          },
        ]}
      >
        <Text style={[styles.score, { color, fontSize: size * 0.3 }]}>{score}</Text>
        <Text style={[styles.outOf, { fontSize: size * 0.1 }]}>/100</Text>
      </View>
      <View style={[styles.badge, { backgroundColor: passed ? theme.colors.successLight : theme.colors.errorLight }]}>
        <Ionicons
          name={passed ? 'checkmark' : 'close'}
          size={14}
          color={passed ? theme.colors.success : theme.colors.error}
        />
        <Text style={[styles.badgeText, { color: passed ? theme.colors.success : theme.colors.error }]}>
          {label}
        </Text>
      </View>
    </View>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    container: {
      alignItems: 'center',
      gap: theme.spacing.md,
    },
    ring: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.colors.surface,
      ...theme.shadow.md,
    },
    score: {
      fontWeight: '800',
      lineHeight: undefined,
    },
    outOf: {
      color: theme.colors.textTertiary,
      fontWeight: '500',
      marginTop: -4,
    },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.sm,
      borderRadius: theme.radius.full,
    },
    badgeText: {
      ...theme.typography.bodyMedium,
      fontWeight: '700',
    },
  });
}
