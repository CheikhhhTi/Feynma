import { useMemo } from 'react';
import { ScrollView, View, Text, StyleSheet, Alert, Switch } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { supabase } from '../../services/supabase';
import { clearSessions } from '../../services/storage';
import { useTheme } from '../../contexts/ThemeContext';
import { FREE_MODELS } from '../../constants/config';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { theme, isDark, toggleTheme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  async function handleClearProgress() {
    Alert.alert(
      'Clear All Progress',
      'This will delete all your session history and stats. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear', style: 'destructive',
          onPress: async () => {
            await clearSessions();
            Alert.alert('Done', 'Your progress has been cleared.');
          },
        },
      ]
    );
  }

  function handleSignOut() {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out', style: 'destructive',
          onPress: () => supabase.auth.signOut(),
        },
      ]
    );
  }

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Settings</Text>

      {/* Appearance */}
      <View style={styles.card}>
        <View style={styles.cardTitleRow}>
          <Ionicons name={isDark ? 'moon' : 'sunny'} size={16} color={theme.colors.text} />
          <Text style={styles.cardTitle}>Appearance</Text>
        </View>
        <View style={styles.toggleRow}>
          <View style={styles.toggleInfo}>
            <Text style={styles.toggleLabel}>{isDark ? 'Dark Mode' : 'Light Mode'}</Text>
            <Text style={styles.toggleSub}>
              {isDark ? 'Easy on the eyes at night' : 'Classic bright look'}
            </Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      {/* AI Model */}
      <View style={styles.card}>
        <View style={styles.cardTitleRow}>
          <Ionicons name="hardware-chip" size={16} color={theme.colors.text} />
          <Text style={styles.cardTitle}>AI Model</Text>
        </View>
        <View style={styles.modelRow}>
          <View style={styles.modelBadge}>
            <Text style={styles.modelBadgeText}>FREE</Text>
          </View>
          <Text style={styles.modelName}>{FREE_MODELS[0]?.split('/')[1]?.split(':')[0] || 'AI'} +{FREE_MODELS.length - 1} fallbacks</Text>
        </View>
        <Text style={styles.cardBody}>
          Powered by Qwen via OpenRouter — completely free to use. Your explanations are evaluated by this AI model using the Feynman Technique criteria.
        </Text>
      </View>

      {/* How it works */}
      <View style={styles.card}>
        <View style={styles.cardTitleRow}>
          <Ionicons name="bulb-outline" size={16} color={theme.colors.text} />
          <Text style={styles.cardTitle}>How Feynma Works</Text>
        </View>
        <View style={styles.stepsList}>
          <StepItem num="1" text="Pick an advanced subject (physics, math, biology...)" theme={theme} styles={styles} />
          <StepItem num="2" text="Study the concept — read the summary and key points" theme={theme} styles={styles} />
          <StepItem num="3" text="Explain it simply — speak it or write it, as if teaching a 12-year-old" theme={theme} styles={styles} />
          <StepItem num="4" text="Get AI feedback — score, simplicity rating, tips to improve" theme={theme} styles={styles} />
        </View>
      </View>

      {/* Feynman Technique */}
      <View style={[styles.card, { backgroundColor: theme.colors.primaryLight, borderColor: theme.colors.primary + '50' }]}>
        <View style={styles.cardTitleRow}>
          <Ionicons name="bulb" size={16} color={theme.colors.primary} />
          <Text style={[styles.cardTitle, { color: theme.colors.primary }]}>The Feynman Technique</Text>
        </View>
        <Text style={[styles.cardBody, { color: theme.colors.primaryDark }]}>
          Named after physicist Richard Feynman, this technique says: if you can't explain something simply, you don't truly understand it. The goal isn't to memorize — it's to understand deeply enough to teach it.
        </Text>
        <Text style={[styles.scoreGuide, { color: theme.colors.primaryDark, backgroundColor: theme.colors.primary + '25' }]}>
          Score 65+ = Feynman technique applied successfully
        </Text>
      </View>

      {/* Data */}
      <View style={styles.card}>
        <View style={styles.cardTitleRow}>
          <Ionicons name="bar-chart" size={16} color={theme.colors.text} />
          <Text style={styles.cardTitle}>Your Data</Text>
        </View>
        <Text style={styles.cardBody}>
          Your sessions are stored in Supabase and linked to your account.
        </Text>
        <TouchableOpacity style={styles.clearBtn} onPress={handleClearProgress} activeOpacity={0.8}>
          <Text style={styles.clearBtnText}>Clear All Progress</Text>
        </TouchableOpacity>
      </View>

      {/* Account */}
      <View style={styles.card}>
        <View style={styles.cardTitleRow}>
          <Ionicons name="person" size={16} color={theme.colors.text} />
          <Text style={styles.cardTitle}>Account</Text>
        </View>
        <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut} activeOpacity={0.8}>
          <Text style={styles.signOutBtnText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      {/* About */}
      <View style={styles.aboutSection}>
        <Text style={styles.aboutTitle}>Feynma v1.0</Text>
        <Text style={styles.aboutSub}>Learn anything by teaching it.</Text>
      </View>
    </ScrollView>
  );
}

function StepItem({ num, text, theme, styles }) {
  return (
    <View style={styles.stepItem}>
      <View style={styles.stepNum}>
        <Text style={styles.stepNumText}>{num}</Text>
      </View>
      <Text style={styles.stepText}>{text}</Text>
    </View>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    content: { padding: theme.spacing.md, paddingBottom: theme.spacing.xxl, gap: theme.spacing.lg },
    title: { ...theme.typography.h2, color: theme.colors.text, paddingTop: theme.spacing.sm },
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.md,
      gap: theme.spacing.md,
      ...theme.shadow.sm,
      borderWidth: 1, borderColor: theme.colors.border,
    },
    cardTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    cardTitle: { ...theme.typography.h4, color: theme.colors.text },
    cardBody: { ...theme.typography.bodySmall, color: theme.colors.textSecondary, lineHeight: 20 },
    toggleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    toggleInfo: { gap: 2 },
    toggleLabel: { ...theme.typography.bodyMedium, color: theme.colors.text, fontWeight: '600' },
    toggleSub: { ...theme.typography.caption, color: theme.colors.textSecondary },
    modelRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
    modelBadge: {
      backgroundColor: theme.colors.success,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: 3,
      borderRadius: theme.radius.full,
    },
    modelBadgeText: { ...theme.typography.label, color: '#FFFFFF' },
    modelName: { ...theme.typography.bodyMedium, color: theme.colors.text, fontWeight: '700' },
    stepsList: { gap: theme.spacing.sm },
    stepItem: { flexDirection: 'row', gap: theme.spacing.sm, alignItems: 'flex-start' },
    stepNum: {
      width: 22, height: 22, borderRadius: 11,
      backgroundColor: theme.colors.primary,
      alignItems: 'center', justifyContent: 'center',
      flexShrink: 0, marginTop: 1,
    },
    stepNumText: { color: '#FFF', fontWeight: '800', fontSize: 11 },
    stepText: { ...theme.typography.bodySmall, color: theme.colors.text, flex: 1, lineHeight: 20 },
    scoreGuide: {
      ...theme.typography.bodySmall,
      fontWeight: '700',
      padding: theme.spacing.sm,
      borderRadius: theme.radius.sm,
      textAlign: 'center',
    },
    clearBtn: {
      borderWidth: 1.5,
      borderColor: theme.colors.error,
      borderRadius: theme.radius.md,
      paddingVertical: theme.spacing.sm,
      alignItems: 'center',
    },
    clearBtnText: { ...theme.typography.bodySmall, color: theme.colors.error, fontWeight: '700' },
    signOutBtn: {
      borderWidth: 1.5,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.md,
      paddingVertical: theme.spacing.sm,
      alignItems: 'center',
    },
    signOutBtnText: { ...theme.typography.bodySmall, color: theme.colors.textSecondary, fontWeight: '700' },
    aboutSection: { alignItems: 'center', gap: theme.spacing.xs, paddingVertical: theme.spacing.md },
    aboutTitle: { ...theme.typography.h4, color: theme.colors.textSecondary },
    aboutSub: { ...theme.typography.bodySmall, color: theme.colors.textTertiary },
  });
}
