import { useEffect, useState, useCallback, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getSessions, getStats } from '../../services/storage';
import { useTheme } from '../../contexts/ThemeContext';

export default function ProgressScreen() {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [sessions, setSessions] = useState([]);
  const [stats, setStats] = useState(null);

  useFocusEffect(
    useCallback(() => {
      async function load() {
        const [s, sess] = await Promise.all([getStats(), getSessions()]);
        setStats(s);
        setSessions(sess);
      }
      load();
    }, [])
  );

  const avgScore = stats && stats.totalSessions > 0
    ? Math.round(stats.totalScore / stats.totalSessions)
    : 0;
  const passRate = stats && stats.totalSessions > 0
    ? Math.round((stats.passedSessions / stats.totalSessions) * 100)
    : 0;

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Progress</Text>

      {stats && stats.totalSessions > 0 ? (
        <>
          <View style={styles.statsGrid}>
            <BigStat value={stats.totalSessions} label="Total Sessions" styles={styles} />
            <BigStat value={`${avgScore}`} label="Average Score" styles={styles} />
            <BigStat value={`${passRate}%`} label="Pass Rate" styles={styles} />
            <BigStat value={stats.streak} label="Current Streak" showFlame styles={styles} />
          </View>

          {sessions.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Score History</Text>
              <ScoreChart sessions={sessions.slice(0, 15).reverse()} theme={theme} styles={styles} />
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>All Sessions</Text>
            {sessions.map((session) => (
              <SessionItem
                key={session.id}
                session={session}
                theme={theme}
                styles={styles}
                onPress={() => router.push(`/results/${session.id}`)}
              />
            ))}
          </View>
        </>
      ) : (
        <EmptyState theme={theme} styles={styles} />
      )}
    </ScrollView>
  );
}

function BigStat({ value, label, showFlame, styles }) {
  return (
    <View style={styles.bigStat}>
      <View style={styles.bigStatValueRow}>
        <Text style={styles.bigStatValue}>{value}</Text>
        {showFlame && <Ionicons name="flame" size={22} color={styles._text} />}
      </View>
      <Text style={styles.bigStatLabel}>{label}</Text>
    </View>
  );
}

function ScoreChart({ sessions, theme, styles }) {
  const max = 100;
  return (
    <View style={styles.chart}>
      <View style={styles.chartBars}>
        {sessions.map((s) => {
          const height = Math.max(4, (s.score / max) * 100);
          const color = s.score >= 65 ? theme.colors.success : theme.colors.error;
          return (
            <View key={s.id} style={styles.barWrapper}>
              <View style={[styles.bar, { height, backgroundColor: color + '90' }]} />
              <View style={[styles.barFill, { height: Math.min(height, s.score / max * 100), backgroundColor: color }]} />
            </View>
          );
        })}
      </View>
      <View style={styles.chartLine} />
      <Text style={styles.chartLabel}>Last {sessions.length} sessions</Text>
    </View>
  );
}

function SessionItem({ session, onPress, theme, styles }) {
  const scoreColor =
    session.score >= 80 ? theme.colors.success :
    session.score >= 65 ? theme.colors.secondary :
    session.score >= 50 ? theme.colors.warning :
    theme.colors.error;

  return (
    <TouchableOpacity style={styles.sessionItem} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.scoreIndicator, { backgroundColor: scoreColor }]}>
        <Text style={styles.scoreIndicatorText}>{session.score}</Text>
      </View>
      <View style={styles.sessionInfo}>
        <Text style={styles.sessionTitle} numberOfLines={1}>{session.subjectTitle}</Text>
        <View style={styles.sessionMetaRow}>
          <Text style={styles.sessionMeta}>
            {new Date(session.date).toLocaleDateString('en', { year: 'numeric', month: 'short', day: 'numeric' })}
            {' · '}
          </Text>
          <Ionicons name={session.mode === 'voice' ? 'mic' : 'create'} size={11} color={theme.colors.textSecondary} />
          <Text style={styles.sessionMeta}>{session.mode === 'voice' ? ' Voice · ' : ' Text · '}</Text>
          <Ionicons
            name={session.passed ? 'checkmark' : 'close'}
            size={11}
            color={session.passed ? theme.colors.success : theme.colors.error}
          />
          <Text style={styles.sessionMeta}>{session.passed ? ' Passed' : ' Not passed'}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function EmptyState({ theme, styles }) {
  return (
    <View style={styles.empty}>
      <Ionicons name="bar-chart" size={56} color={theme.colors.textTertiary} />
      <Text style={styles.emptyTitle}>No sessions yet</Text>
      <Text style={styles.emptyBody}>
        Complete your first Feynman session to see your progress here.
      </Text>
      <TouchableOpacity style={styles.emptyButton} onPress={() => router.push('/subjects')}>
        <Text style={styles.emptyButtonText}>Start Learning</Text>
      </TouchableOpacity>
    </View>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    content: { padding: theme.spacing.md, paddingBottom: theme.spacing.xxl, gap: theme.spacing.lg },
    title: { ...theme.typography.h2, color: theme.colors.text, paddingTop: theme.spacing.sm },
    statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
    bigStat: {
      flex: 1,
      minWidth: '45%',
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.md,
      alignItems: 'center',
      ...theme.shadow.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    bigStatValueRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    bigStatValue: { fontSize: 28, fontWeight: '800', color: theme.colors.text },
    bigStatLabel: { ...theme.typography.caption, color: theme.colors.textSecondary, marginTop: 4, fontWeight: '600', textAlign: 'center' },
    section: { gap: theme.spacing.sm },
    sectionTitle: { ...theme.typography.h4, color: theme.colors.text },
    chart: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.md,
      ...theme.shadow.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    chartBars: { flexDirection: 'row', alignItems: 'flex-end', height: 100, gap: 4, paddingBottom: 2 },
    barWrapper: { flex: 1, height: 100, justifyContent: 'flex-end', position: 'relative' },
    bar: { position: 'absolute', bottom: 0, left: 0, right: 0, borderRadius: 3 },
    barFill: { borderRadius: 3 },
    chartLine: { height: 1, backgroundColor: theme.colors.border, marginTop: theme.spacing.xs },
    chartLabel: { ...theme.typography.caption, color: theme.colors.textTertiary, textAlign: 'center', marginTop: theme.spacing.xs },
    sessionItem: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.md,
      padding: theme.spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    scoreIndicator: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
    scoreIndicatorText: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 },
    sessionInfo: { flex: 1 },
    sessionTitle: { ...theme.typography.bodyMedium, color: theme.colors.text },
    sessionMetaRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', marginTop: 2 },
    sessionMeta: { ...theme.typography.caption, color: theme.colors.textSecondary },
    empty: { alignItems: 'center', paddingTop: theme.spacing.xxl, gap: theme.spacing.md, paddingHorizontal: theme.spacing.lg },
    emptyTitle: { ...theme.typography.h3, color: theme.colors.text, textAlign: 'center' },
    emptyBody: { ...theme.typography.body, color: theme.colors.textSecondary, textAlign: 'center', lineHeight: 22 },
    emptyButton: {
      backgroundColor: theme.colors.primary,
      paddingHorizontal: theme.spacing.xl,
      paddingVertical: theme.spacing.md,
      borderRadius: theme.radius.full,
      marginTop: theme.spacing.sm,
    },
    emptyButtonText: { ...theme.typography.bodyMedium, color: '#FFFFFF', fontWeight: '700' },
  });
}
