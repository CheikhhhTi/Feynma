import { useEffect, useState, useMemo } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getSubjectByIdAsync } from '../../hooks/useSubjects';
import { FIELD_COLORS, DIFFICULTY_LABELS, FIELD_ICONS } from '../../constants/theme';
import { useTheme } from '../../contexts/ThemeContext';

export default function SubjectDetailScreen() {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSubjectByIdAsync(id).then((s) => {
      setSubject(s);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (!subject) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.errorText}>Subject not found.</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backLink}>← Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const fieldColor = FIELD_COLORS[subject.field] || theme.colors.primary;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backBtnText}>← Back</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Ionicons name={FIELD_ICONS[subject.field] || 'book'} size={56} color={fieldColor} />
          <View style={[styles.fieldBadge, { backgroundColor: fieldColor + '20' }]}>
            <Text style={[styles.fieldText, { color: fieldColor }]}>{subject.field}</Text>
          </View>
          <Text style={styles.heroTitle}>{subject.title}</Text>
          <Text style={styles.heroSub}>{subject.category}</Text>

          <View style={styles.diffRow}>
            {[1, 2, 3, 4, 5].map((i) => (
              <View
                key={i}
                style={[
                  styles.diffDot,
                  { backgroundColor: i <= subject.difficulty ? fieldColor : theme.colors.border },
                ]}
              />
            ))}
            <Text style={[styles.diffLabel, { color: fieldColor }]}>
              {DIFFICULTY_LABELS[subject.difficulty]}
            </Text>
          </View>
        </View>

        <View style={styles.summaryBox}>
          <Text style={styles.summaryText}>{subject.shortDescription}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What is it?</Text>
          {subject.conceptSummary.trim().split('\n\n').map((para, i) => (
            <Text key={i} style={styles.para}>{para.trim()}</Text>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Concepts</Text>
          {subject.keyPoints.map((point, i) => (
            <View key={i} style={styles.keyPoint}>
              <View style={[styles.keyPointDot, { backgroundColor: fieldColor }]} />
              <Text style={styles.keyPointText}>{point}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.challengeBox, { borderColor: fieldColor + '40', backgroundColor: fieldColor + '08' }]}>
          <Text style={styles.challengeTitle}>The Feynman Challenge</Text>
          <Text style={styles.challengeBody}>
            Now explain <Text style={{ fontWeight: '700' }}>{subject.title}</Text> in simple words — as if you're teaching it to a curious 12-year-old. No jargon allowed!
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.startBtn, { backgroundColor: fieldColor }]}
          onPress={() => router.push(`/session/${subject.id}`)}
          activeOpacity={0.85}
        >
          <View style={styles.startBtnContent}>
            <Ionicons name="mic" size={20} color="#FFFFFF" />
            <Text style={styles.startBtnText}>Start Feynman Session</Text>
          </View>
        </TouchableOpacity>

        <View style={{ height: insets.bottom + theme.spacing.xl }} />
      </ScrollView>
    </View>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing.lg,
    },
    errorText: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
    },
    backLink: {
      ...theme.typography.body,
      color: theme.colors.primary,
      marginTop: theme.spacing.md,
    },
    backBtn: {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
    },
    backBtnText: {
      ...theme.typography.bodyMedium,
      color: theme.colors.primary,
      fontWeight: '600',
    },
    content: {
      padding: theme.spacing.md,
      gap: theme.spacing.lg,
    },
    hero: {
      alignItems: 'center',
      gap: theme.spacing.sm,
      paddingVertical: theme.spacing.md,
    },
    fieldBadge: {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: 4,
      borderRadius: theme.radius.full,
    },
    fieldText: {
      ...theme.typography.label,
    },
    heroTitle: {
      ...theme.typography.h2,
      color: theme.colors.text,
      textAlign: 'center',
    },
    heroSub: {
      ...theme.typography.bodySmall,
      color: theme.colors.textSecondary,
    },
    diffRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs,
      marginTop: theme.spacing.xs,
    },
    diffDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
    },
    diffLabel: {
      ...theme.typography.label,
      marginLeft: theme.spacing.xs,
    },
    summaryBox: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    summaryText: {
      ...theme.typography.body,
      color: theme.colors.text,
      lineHeight: 26,
      fontStyle: 'italic',
    },
    section: {
      gap: theme.spacing.sm,
    },
    sectionTitle: {
      ...theme.typography.h3,
      color: theme.colors.text,
    },
    para: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      lineHeight: 26,
    },
    keyPoint: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
      alignItems: 'flex-start',
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.md,
      padding: theme.spacing.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    keyPointDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginTop: 6,
      flexShrink: 0,
    },
    keyPointText: {
      ...theme.typography.body,
      color: theme.colors.text,
      flex: 1,
      lineHeight: 22,
    },
    challengeBox: {
      borderRadius: theme.radius.lg,
      padding: theme.spacing.md,
      borderWidth: 1.5,
      gap: theme.spacing.sm,
    },
    challengeTitle: {
      ...theme.typography.h4,
      color: theme.colors.text,
    },
    challengeBody: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      lineHeight: 24,
    },
    startBtn: {
      borderRadius: theme.radius.xl,
      paddingVertical: theme.spacing.lg,
      alignItems: 'center',
      ...theme.shadow.lg,
    },
    startBtnContent: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    startBtnText: {
      ...theme.typography.h4,
      color: '#FFFFFF',
      fontWeight: '700',
    },
  });
}
