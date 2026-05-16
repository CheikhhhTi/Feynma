import { useEffect, useState, useMemo } from 'react';
import {
  ScrollView, View, Text, TouchableOpacity, StyleSheet, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getSessionById } from '../../services/storage';
import { getSubjectByIdAsync } from '../../hooks/useSubjects';
import { FIELD_COLORS } from '../../constants/theme';
import { useTheme } from '../../contexts/ThemeContext';
import ScoreRing from '../../components/ScoreRing';
import {
  RatingRow, TipsCard, MissingConceptsCard, FeedbackSummaryCard,
} from '../../components/FeedbackCard';

export default function ResultsScreen() {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [session, setSession] = useState(null);
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const s = await getSessionById(id);
      setSession(s);
      if (s?.subjectId) {
        const subj = await getSubjectByIdAsync(s.subjectId);
        setSubject(subj);
      }
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (!session) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.errorText}>Session not found.</Text>
        <TouchableOpacity onPress={() => router.replace('/')}>
          <Text style={styles.homeLink}>← Go home</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const fieldColor = subject ? (FIELD_COLORS[subject.field] || theme.colors.primary) : theme.colors.primary;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Results</Text>
        <TouchableOpacity onPress={() => router.replace('/')} style={styles.closeBtn}>
          <Ionicons name="close" size={22} color={theme.colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.subjectLabel}>{session.subjectTitle}</Text>

        <View style={styles.scoreSection}>
          <ScoreRing score={session.score} passed={session.passed} />
        </View>

        <View style={styles.transcriptCard}>
          <View style={styles.transcriptLabelRow}>
            <Ionicons name={session.mode === 'voice' ? 'mic' : 'create'} size={12} color={theme.colors.textSecondary} />
            <Text style={styles.transcriptLabel}>
              {session.mode === 'voice' ? 'Your explanation (transcribed)' : 'Your explanation'}
            </Text>
          </View>
          <Text style={styles.transcriptText}>"{session.transcript}"</Text>
        </View>

        {session.feedback && (
          <View style={styles.section}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="clipboard" size={15} color={theme.colors.text} />
              <Text style={styles.sectionTitle}>Overall Feedback</Text>
            </View>
            <FeedbackSummaryCard feedback={session.feedback} />
          </View>
        )}

        {(session.simplicity || session.accuracy || session.clarity) && (
          <View style={styles.ratingsCard}>
            <Text style={styles.sectionTitle}>Breakdown</Text>
            {session.simplicity && (
              <RatingRow
                label="Simplicity"
                rating={session.simplicity.rating}
                comment={session.simplicity.comment}
              />
            )}
            {session.accuracy && (
              <RatingRow
                label="Accuracy"
                rating={session.accuracy.rating}
                comment={session.accuracy.comment}
              />
            )}
            {session.clarity && (
              <RatingRow
                label="Clarity"
                rating={session.clarity.rating}
                comment={session.clarity.comment}
              />
            )}
          </View>
        )}

        <TipsCard tips={session.tips} />
        <MissingConceptsCard concepts={session.missingConcepts} />

        <View style={styles.actions}>
          {subject && (
            <TouchableOpacity
              style={[styles.retryBtn, { borderColor: fieldColor }]}
              onPress={() => router.replace(`/session/${session.subjectId}`)}
              activeOpacity={0.8}
            >
              <View style={styles.btnContent}>
                <Ionicons name="refresh" size={16} color={fieldColor} />
                <Text style={[styles.retryBtnText, { color: fieldColor }]}>Try Again</Text>
              </View>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.subjectsBtn, { backgroundColor: fieldColor }]}
            onPress={() => router.replace('/subjects')}
            activeOpacity={0.85}
          >
            <View style={styles.btnContent}>
              <Ionicons name="book" size={16} color="#FFFFFF" />
              <Text style={styles.subjectsBtnText}>Browse Subjects</Text>
            </View>
          </TouchableOpacity>
        </View>

        {session.passed ? (
          <View style={styles.successBanner}>
            <View style={styles.bannerContent}>
              <Ionicons name="trophy" size={16} color={theme.colors.success} />
              <Text style={styles.successBannerText}>
                Feynman Technique mastered! You explained it simply and accurately.
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.encourageBanner}>
            <View style={styles.bannerContent}>
              <Ionicons name="trending-up" size={16} color={theme.colors.primary} />
              <Text style={styles.encourageBannerText}>
                Keep at it! Re-study the concept and try again — simplicity takes practice.
              </Text>
            </View>
          </View>
        )}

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
      gap: theme.spacing.md,
    },
    errorText: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
    },
    homeLink: {
      ...theme.typography.body,
      color: theme.colors.primary,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    headerTitle: {
      ...theme.typography.h4,
      color: theme.colors.text,
    },
    closeBtn: {
      padding: theme.spacing.sm,
    },
    content: {
      padding: theme.spacing.md,
      gap: theme.spacing.lg,
    },
    subjectLabel: {
      ...theme.typography.bodySmall,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      fontWeight: '600',
    },
    scoreSection: {
      alignItems: 'center',
      paddingVertical: theme.spacing.md,
    },
    transcriptCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
      gap: theme.spacing.sm,
    },
    transcriptLabelRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    transcriptLabel: {
      ...theme.typography.label,
      color: theme.colors.textSecondary,
    },
    transcriptText: {
      ...theme.typography.body,
      color: theme.colors.text,
      lineHeight: 24,
      fontStyle: 'italic',
    },
    section: {
      gap: theme.spacing.sm,
    },
    sectionTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    sectionTitle: {
      ...theme.typography.h4,
      color: theme.colors.text,
      fontSize: 15,
    },
    ratingsCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.md,
      ...theme.shadow.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
      gap: theme.spacing.sm,
    },
    actions: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
    },
    btnContent: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    retryBtn: {
      flex: 1,
      borderRadius: theme.radius.xl,
      paddingVertical: theme.spacing.md,
      alignItems: 'center',
      borderWidth: 2,
    },
    retryBtnText: {
      ...theme.typography.bodyMedium,
      fontWeight: '700',
    },
    subjectsBtn: {
      flex: 1,
      borderRadius: theme.radius.xl,
      paddingVertical: theme.spacing.md,
      alignItems: 'center',
      ...theme.shadow.sm,
    },
    subjectsBtnText: {
      ...theme.typography.bodyMedium,
      color: '#FFFFFF',
      fontWeight: '700',
    },
    bannerContent: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.spacing.sm,
    },
    successBanner: {
      backgroundColor: theme.colors.successLight,
      borderRadius: theme.radius.xl,
      padding: theme.spacing.md,
      borderWidth: 1,
      borderColor: theme.colors.success + '40',
    },
    successBannerText: {
      ...theme.typography.bodySmall,
      color: theme.colors.success,
      fontWeight: '600',
      lineHeight: 20,
      flex: 1,
    },
    encourageBanner: {
      backgroundColor: theme.colors.primaryLight,
      borderRadius: theme.radius.xl,
      padding: theme.spacing.md,
      borderWidth: 1,
      borderColor: theme.colors.primary + '40',
    },
    encourageBannerText: {
      ...theme.typography.bodySmall,
      color: theme.colors.primary,
      fontWeight: '600',
      lineHeight: 20,
      flex: 1,
    },
  });
}
