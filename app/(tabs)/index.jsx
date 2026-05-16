import { useEffect, useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFonts, Rubik_800ExtraBold } from '@expo-google-fonts/rubik';
import { useSubjects } from '../../hooks/useSubjects';
import { getSessions, getStats } from '../../services/storage';
import { useTheme } from '../../contexts/ThemeContext';
import { supabase } from '../../services/supabase';
import SubjectCard from '../../components/SubjectCard';

function getDailyFrom(subjects) {
  if (!subjects.length) return null;
  const dayOfYear = Math.floor(
    (new Date() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24)
  );
  return subjects[dayOfYear % subjects.length];
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { theme, isDark, toggleTheme } = useTheme();
  const [fontsLoaded] = useFonts({ Rubik_800ExtraBold });
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [stats, setStats] = useState(null);
  const [initials, setInitials] = useState('?');
  const [recentSessions, setRecentSessions] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const { subjects } = useSubjects();
  const dailySubject = getDailyFrom(subjects);

  async function load() {
    const [s, sessions] = await Promise.all([getStats(), getSessions()]);
    setStats(s);
    setRecentSessions(sessions.slice(0, 5));
  }

  useEffect(() => { load(); }, []);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) return;
      const name = user.user_metadata?.full_name || user.email || '';
      const parts = name.split(/[\s@]+/).filter(Boolean);
      setInitials(parts[0]?.[0]?.toUpperCase() || '?');
    });
  }, []);

  async function onRefresh() {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} />}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.avatar} onPress={() => router.push('/(tabs)/settings')} activeOpacity={0.8}>
            <Text style={styles.avatarText}>{initials}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.themeToggle} onPress={toggleTheme} activeOpacity={0.8}>
            <Ionicons name={isDark ? 'sunny' : 'moon'} size={20} color={theme.colors.primary} />
          </TouchableOpacity>
        </View>
        <Text style={styles.appName}>Feynma</Text>
        <Text style={styles.tagline}>Learn by explaining simply</Text>
        <View style={styles.greetingRow}>
          <Text style={styles.greeting}>{greeting()}</Text>
          <Text style={styles.subtitle}>Ready to break something down?</Text>
        </View>
      </View>

      {/* Daily Subject */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Challenge</Text>
          <Text style={styles.sectionDate}>
            {new Date().toLocaleDateString('en', { weekday: 'long', month: 'short', day: 'numeric' })}
          </Text>
        </View>
        <SubjectCard
          subject={dailySubject}
          onPress={() => router.push(`/subject/${dailySubject.id}`)}
        />
      </View>

      {/* Stats */}
      {stats && stats.totalSessions > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Progress</Text>
          <View style={styles.statsRow}>
            <StatCard value={stats.totalSessions} label="Sessions" color={theme.colors.primary} styles={styles} />
            <StatCard
              value={stats.totalSessions > 0 ? Math.round(stats.totalScore / stats.totalSessions) : 0}
              label="Avg Score"
              color="#7C3AED"
              styles={styles}
            />
            <StatCard value={stats.streak} label="Week Streak" color="#059669" showFlame styles={styles} />
          </View>
        </View>
      )}

      {/* Recent Sessions */}
      {recentSessions.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Sessions</Text>
            <TouchableOpacity onPress={() => router.push('/progress')}>
              <Text style={styles.seeAll}>See all →</Text>
            </TouchableOpacity>
          </View>
          {recentSessions.map((session) => (
            <SessionRow
              key={session.id}
              session={session}
              theme={theme}
              styles={styles}
              onPress={() => router.push(`/results/${session.id}`)}
            />
          ))}
        </View>
      )}

      {/* CTA if no sessions */}
      {recentSessions.length === 0 && (
        <View style={styles.cta}>
          <Ionicons name="rocket" size={48} color={theme.colors.primary} />
          <Text style={styles.ctaTitle}>Start your first session</Text>
          <Text style={styles.ctaBody}>
            Pick a subject, study it, then explain it in your own words. Claude will evaluate how well you applied the Feynman Technique.
          </Text>
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={() => router.push('/subjects')}
            activeOpacity={0.85}
          >
            <Text style={styles.ctaButtonText}>Browse Subjects</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

function StatCard({ value, label, color, showFlame, styles }) {
  return (
    <View style={[styles.statCard, { borderTopColor: color, borderTopWidth: 3 }]}>
      <View style={styles.statValueRow}>
        <Text style={[styles.statValue, { color }]}>{value}</Text>
        {showFlame && <Ionicons name="flame" size={20} color={color} />}
      </View>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function SessionRow({ session, onPress, theme, styles }) {
  const scoreColor =
    session.score >= 80 ? theme.colors.success :
    session.score >= 65 ? theme.colors.secondary :
    session.score >= 50 ? theme.colors.warning :
    theme.colors.error;

  return (
    <TouchableOpacity style={styles.sessionRow} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.sessionLeft}>
        <Text style={styles.sessionTitle} numberOfLines={1}>{session.subjectTitle}</Text>
        <View style={styles.sessionDateRow}>
          <Text style={styles.sessionDate}>
            {new Date(session.date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
            {' · '}
          </Text>
          <Ionicons name={session.mode === 'voice' ? 'mic' : 'create'} size={11} color={theme.colors.textSecondary} />
        </View>
      </View>
      <View style={styles.sessionRight}>
        <Text style={[styles.sessionScore, { color: scoreColor }]}>{session.score}</Text>
        <Ionicons
          name={session.passed ? 'checkmark' : 'close'}
          size={14}
          color={session.passed ? theme.colors.success : theme.colors.error}
        />
      </View>
    </TouchableOpacity>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    content: { padding: theme.spacing.md, paddingBottom: theme.spacing.xxl, gap: theme.spacing.lg },
    header: { paddingVertical: theme.spacing.md, gap: 4, alignItems: 'center' },
    topBar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      marginBottom: theme.spacing.sm,
      marginTop: -theme.spacing.sm,
    },
    avatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: theme.colors.primaryLight,
      borderWidth: 1.5,
      borderColor: theme.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarText: {
      fontSize: 19,
      fontWeight: '700',
      color: theme.colors.primary,
    },
    themeToggle: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: theme.colors.surface,
      borderWidth: 1.5,
      borderColor: theme.colors.border,
      alignItems: 'center',
      justifyContent: 'center',
      ...theme.shadow.sm,
    },
    appName: { fontFamily: 'Rubik_800ExtraBold', fontSize: 57, color: theme.colors.primary, letterSpacing: -1, lineHeight: 50, textAlign: 'center' },
    tagline: { ...theme.typography.body, color: theme.colors.textSecondary, marginBottom: theme.spacing.md },
    greetingRow: { gap: 2 },
    greeting: { ...theme.typography.h3, color: theme.colors.text, textAlign: 'center' },
    subtitle: { ...theme.typography.bodySmall, color: theme.colors.textSecondary, textAlign: 'center' },
    section: { gap: theme.spacing.sm },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    sectionTitle: { ...theme.typography.h4, color: theme.colors.text },
    sectionDate: { ...theme.typography.bodySmall, color: theme.colors.textSecondary },
    seeAll: { ...theme.typography.bodySmall, color: theme.colors.primary, fontWeight: '600' },
    statsRow: { flexDirection: 'row', gap: theme.spacing.sm },
    statCard: {
      flex: 1,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.md,
      padding: theme.spacing.md,
      alignItems: 'center',
      ...theme.shadow.sm,
    },
    statValueRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    statValue: { fontSize: 26, fontWeight: '800', lineHeight: 32 },
    statLabel: { ...theme.typography.caption, color: theme.colors.textSecondary, marginTop: 2, fontWeight: '600' },
    sessionRow: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.md,
      padding: theme.spacing.md,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    sessionLeft: { flex: 1, marginRight: theme.spacing.md },
    sessionTitle: { ...theme.typography.bodyMedium, color: theme.colors.text },
    sessionDateRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
    sessionDate: { ...theme.typography.caption, color: theme.colors.textSecondary },
    sessionRight: { alignItems: 'flex-end' },
    sessionScore: { fontSize: 22, fontWeight: '800', lineHeight: 26 },
    cta: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.xl,
      padding: theme.spacing.xl,
      alignItems: 'center',
      gap: theme.spacing.sm,
      ...theme.shadow.md,
    },
    ctaTitle: { ...theme.typography.h3, color: theme.colors.text, textAlign: 'center' },
    ctaBody: { ...theme.typography.body, color: theme.colors.textSecondary, textAlign: 'center', lineHeight: 22 },
    ctaButton: {
      backgroundColor: theme.colors.primary,
      paddingHorizontal: theme.spacing.xl,
      paddingVertical: theme.spacing.md,
      borderRadius: theme.radius.full,
      marginTop: theme.spacing.sm,
      ...theme.shadow.md,
    },
    ctaButtonText: { ...theme.typography.bodyMedium, color: '#FFFFFF', fontWeight: '700' },
  });
}
