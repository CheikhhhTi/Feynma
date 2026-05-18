import { useState, useEffect, useRef, useMemo } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Voice from '@react-native-voice/voice';
import { getSubjectByIdAsync } from '../../hooks/useSubjects';
import { evaluateExplanation } from '../../services/claude';
import { saveSession, createSessionId } from '../../services/storage';
import { FIELD_COLORS, FIELD_ICONS } from '../../constants/theme';
import { useTheme } from '../../contexts/ThemeContext';
import RecordButton from '../../components/RecordButton';

const STEPS = { STUDY: 1, EXPLAIN: 2, PROCESSING: 3 };

export default function SessionScreen() {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [subject, setSubject] = useState(null);
  const [subjectLoading, setSubjectLoading] = useState(true);

  const [step, setStep] = useState(STEPS.STUDY);
  const [mode, setMode] = useState('voice');
  const [textInput, setTextInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [partialResult, setPartialResult] = useState('');
  const [error, setError] = useState(null);
  const [processingStatus, setProcessingStatus] = useState('Evaluating with AI...');
  const [thinkingWord, setThinkingWord] = useState('MorGueying');
  const thinkingRef = useRef(null);

  useEffect(() => {
    getSubjectByIdAsync(id).then((s) => {
      setSubject(s);
      setSubjectLoading(false);
    });
  }, [id]);

  useEffect(() => {
    Voice.onSpeechStart = () => setIsListening(true);
    Voice.onSpeechEnd = () => setIsListening(false);
    Voice.onSpeechPartialResults = (e) => {
      if (e.value?.[0]) setPartialResult(e.value[0]);
    };
    Voice.onSpeechResults = (e) => {
      if (e.value?.[0]) {
        setTextInput(e.value[0]);
        setPartialResult('');
      }
      setIsListening(false);
    };
    Voice.onSpeechError = (e) => {
      setIsListening(false);
      setPartialResult('');
      const code = e.error?.code;
      if (code !== '7' && code !== 7) {
        setError('Speech recognition error — please try again.');
      }
    };
    return () => {
      Voice.destroy().catch(() => {});
    };
  }, []);

  const THINKING_WORDS = ['Thinking', 'MorGueying', 'Guindoing', 'Kagning', 'Sixsevening', 'Pikouing'];

  useEffect(() => {
    if (step === STEPS.PROCESSING) {
      let index = 0;
      setThinkingWord(THINKING_WORDS[0]);
      thinkingRef.current = setInterval(() => {
        index = (index + 1) % THINKING_WORDS.length;
        setThinkingWord(THINKING_WORDS[index]);
      }, 2000);
    } else {
      clearInterval(thinkingRef.current);
    }
    return () => clearInterval(thinkingRef.current);
  }, [step]);

  async function startListening() {
    setError(null);
    setPartialResult('');
    setTextInput('');
    try {
      await Voice.start('en-US');
    } catch (e) {
      setError('Could not start speech recognition: ' + e.message);
    }
  }

  async function stopListening() {
    try {
      await Voice.stop();
    } catch {
      setIsListening(false);
    }
  }

  async function handleSubmit() {
    setError(null);
    const transcript = textInput.trim();
    if (transcript.length < 15) {
      setError('Please write a bit more — aim for at least a few sentences.');
      return;
    }
    setStep(STEPS.PROCESSING);
    setProcessingStatus('Evaluating with AI...');
    try {
      const evaluation = await evaluateExplanation(subject, transcript, setProcessingStatus);
      const sessionId = createSessionId();
      await saveSession({
        id: sessionId,
        subjectId: subject.id,
        subjectTitle: subject.title,
        date: new Date().toISOString(),
        transcript,
        mode,
        ...evaluation,
      });
      router.replace(`/results/${sessionId}`);
    } catch (e) {
      setError(e.message);
      setStep(STEPS.EXPLAIN);
    }
  }

  if (subjectLoading) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (!subject) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.notFound}>Subject not found.</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backLink}>← Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const fieldColor = FIELD_COLORS[subject.field] || theme.colors.primary;

  if (step === STEPS.PROCESSING) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color={fieldColor} />
        <Text style={styles.processingText}>{thinkingWord}...</Text>
        <Text style={styles.processingSubText}>AI is analyzing your Feynman technique</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => {
            if (isListening) stopListening();
            if (step === STEPS.EXPLAIN) setStep(STEPS.STUDY);
            else router.back();
          }}>
            <Text style={styles.backBtnText}>← Back</Text>
          </TouchableOpacity>
          <View style={styles.stepBar}>
            {[1, 2].map((s) => (
              <View key={s} style={[styles.stepDot, step >= s && { backgroundColor: fieldColor }]} />
            ))}
          </View>
          <Text style={styles.stepLabel}>
            {step === STEPS.STUDY ? 'Step 1 of 2 — Study' : 'Step 2 of 2 — Explain'}
          </Text>
        </View>

        {step === STEPS.STUDY && (
          <StudyStep
            subject={subject}
            fieldColor={fieldColor}
            onReady={() => setStep(STEPS.EXPLAIN)}
            styles={styles}
          />
        )}

        {step === STEPS.EXPLAIN && (
          <ExplainStep
            subject={subject}
            fieldColor={fieldColor}
            mode={mode}
            onModeChange={(m) => {
              if (isListening) stopListening();
              setMode(m);
              setTextInput('');
              setPartialResult('');
              setError(null);
            }}
            isListening={isListening}
            partialResult={partialResult}
            textInput={textInput}
            onTextChange={setTextInput}
            onRecordToggle={() => isListening ? stopListening() : startListening()}
            onSubmit={handleSubmit}
            error={error}
            theme={theme}
            styles={styles}
          />
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

function StudyStep({ subject, fieldColor, onReady, styles }) {
  return (
    <ScrollView contentContainerStyle={styles.stepContent} showsVerticalScrollIndicator={false}>
      <View style={styles.studyHeader}>
        <Ionicons name={FIELD_ICONS[subject.field] || 'book'} size={48} color={fieldColor} />
        <Text style={styles.studyTitle}>Study this concept</Text>
        <Text style={styles.subjectName}>{subject.title}</Text>
      </View>
      <Text style={styles.studyHint}>Read carefully. You'll explain this in your own words next.</Text>
      {subject.conceptSummary.trim().split('\n\n').map((para, i) => (
        <Text key={i} style={styles.para}>{para.trim()}</Text>
      ))}
      <View style={styles.keyPointsBox}>
        <Text style={styles.keyPointsTitle}>Key ideas to remember:</Text>
        {subject.keyPoints.map((point, i) => (
          <View key={i} style={styles.keyPoint}>
            <Text style={[styles.keyPointNum, { color: fieldColor }]}>{i + 1}</Text>
            <Text style={styles.keyPointText}>{point}</Text>
          </View>
        ))}
      </View>
      <TouchableOpacity style={[styles.readyBtn, { backgroundColor: fieldColor }]} onPress={onReady} activeOpacity={0.85}>
        <Text style={styles.readyBtnText}>I understand it → Explain it</Text>
      </TouchableOpacity>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

function ExplainStep({
  subject, fieldColor, mode, onModeChange,
  isListening, partialResult,
  textInput, onTextChange, onRecordToggle, onSubmit, error,
  theme, styles,
}) {
  const canSubmit = textInput.trim().length >= 15;

  return (
    <ScrollView
      contentContainerStyle={styles.stepContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.explainHeader}>
        <Text style={styles.explainTitle}>Explain it simply</Text>
        <Text style={styles.explainInstructions}>
          Explain <Text style={{ fontWeight: '700' }}>{subject.title}</Text> as if teaching a curious 12-year-old. No jargon — use analogies and simple language!
        </Text>
      </View>

      <View style={styles.modeToggle}>
        <TouchableOpacity
          style={[styles.modeBtn, mode === 'voice' && { backgroundColor: fieldColor }]}
          onPress={() => onModeChange('voice')}
        >
          <View style={styles.modeBtnContent}>
            <Ionicons name="mic" size={14} color={mode === 'voice' ? '#FFFFFF' : theme.colors.textSecondary} />
            <Text style={[styles.modeBtnText, mode === 'voice' && styles.modeBtnActive]}>Speak it</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeBtn, mode === 'text' && { backgroundColor: fieldColor }]}
          onPress={() => onModeChange('text')}
        >
          <View style={styles.modeBtnContent}>
            <Ionicons name="create" size={14} color={mode === 'text' ? '#FFFFFF' : theme.colors.textSecondary} />
            <Text style={[styles.modeBtnText, mode === 'text' && styles.modeBtnActive]}>Type it</Text>
          </View>
        </TouchableOpacity>
      </View>

      {mode === 'voice' && (
        <View style={styles.voiceSection}>
          <View style={styles.voiceCard}>
            <RecordButton isRecording={isListening} onPress={onRecordToggle} />

            {isListening && (
              <View style={styles.liveBox}>
                <View style={styles.liveHeader}>
                  <View style={styles.recDot} />
                  <Text style={styles.liveLabel}>Listening...</Text>
                </View>
                <Text style={styles.liveText} numberOfLines={4}>
                  {partialResult || 'Start speaking your explanation...'}
                </Text>
              </View>
            )}

            {!isListening && !textInput && (
              <Text style={styles.voiceHint}>
                Tap the mic and explain the concept out loud — your speech will be transcribed automatically.
              </Text>
            )}
          </View>

          {!isListening && textInput.length > 0 && (
            <View style={styles.transcriptCard}>
              <View style={styles.transcriptHeader}>
                <View style={styles.transcriptTitleRow}>
                  <Ionicons name="checkmark-circle" size={16} color={theme.colors.success} />
                  <Text style={styles.transcriptLabel}>Transcribed</Text>
                </View>
                <TouchableOpacity onPress={onRecordToggle} style={styles.reRecordBtn}>
                  <Ionicons name="refresh" size={13} color={theme.colors.textSecondary} />
                  <Text style={styles.reRecordText}>Re-record</Text>
                </TouchableOpacity>
              </View>
              <TextInput
                style={styles.textArea}
                value={textInput}
                onChangeText={onTextChange}
                placeholder="Your transcription..."
                placeholderTextColor={theme.colors.textTertiary}
                multiline
                textAlignVertical="top"
                maxLength={2000}
              />
              <Text style={styles.charCount}>{textInput.length} / 2000</Text>
            </View>
          )}
        </View>
      )}

      {mode === 'text' && (
        <View style={styles.textSection}>
          <TextInput
            style={styles.textArea}
            value={textInput}
            onChangeText={onTextChange}
            placeholder={`Explain ${subject.title} in simple words...\n\nTip: Use analogies, everyday language, and keep it clear!`}
            placeholderTextColor={theme.colors.textTertiary}
            multiline
            textAlignVertical="top"
            maxLength={2000}
          />
          <Text style={styles.charCount}>{textInput.length} / 2000</Text>
        </View>
      )}

      {error && (
        <View style={styles.errorBox}>
          <View style={styles.errorRow}>
            <Ionicons name="warning" size={14} color={theme.colors.error} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        </View>
      )}

      {(mode === 'text' || textInput.length > 0) && (
        <TouchableOpacity
          style={[styles.submitBtn, { backgroundColor: fieldColor }, !canSubmit && styles.submitDisabled]}
          onPress={onSubmit}
          disabled={!canSubmit}
          activeOpacity={0.85}
        >
          <Text style={styles.submitBtnText}>Evaluate My Explanation →</Text>
        </TouchableOpacity>
      )}

      <View style={{ height: 60 }} />
    </ScrollView>
  );
}


function makeStyles(theme) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    center: {
      flex: 1, alignItems: 'center', justifyContent: 'center',
      gap: theme.spacing.md, padding: theme.spacing.lg,
      backgroundColor: theme.colors.background,
    },
    notFound: { ...theme.typography.body, color: theme.colors.textSecondary },
    backLink: { ...theme.typography.body, color: theme.colors.primary, marginTop: 16 },
    processingText: { ...theme.typography.h4, color: theme.colors.text, textAlign: 'center', marginTop: theme.spacing.md },
    processingSubText: { ...theme.typography.bodySmall, color: theme.colors.textSecondary },
    header: {
      paddingHorizontal: theme.spacing.md,
      paddingBottom: theme.spacing.sm,
      gap: theme.spacing.xs,
    },
    backBtnText: { ...theme.typography.bodyMedium, color: theme.colors.primary, fontWeight: '600' },
    stepBar: { flexDirection: 'row', gap: theme.spacing.xs, marginTop: theme.spacing.sm },
    stepDot: { flex: 1, height: 4, borderRadius: 2, backgroundColor: theme.colors.border },
    stepLabel: { ...theme.typography.caption, color: theme.colors.textSecondary, fontWeight: '600' },
    stepContent: { padding: theme.spacing.md, gap: theme.spacing.md },
    studyHeader: { alignItems: 'center', gap: theme.spacing.sm, paddingBottom: theme.spacing.sm },
    studyTitle: { ...theme.typography.h3, color: theme.colors.textSecondary },
    subjectName: { ...theme.typography.h2, color: theme.colors.text, textAlign: 'center' },
    studyHint: { ...theme.typography.bodySmall, color: theme.colors.textSecondary, fontStyle: 'italic', textAlign: 'center' },
    para: { ...theme.typography.body, color: theme.colors.textSecondary, lineHeight: 26 },
    keyPointsBox: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.md,
      gap: theme.spacing.sm,
      borderWidth: 1, borderColor: theme.colors.border,
    },
    keyPointsTitle: { ...theme.typography.bodyMedium, color: theme.colors.text, fontWeight: '700', marginBottom: theme.spacing.xs },
    keyPoint: { flexDirection: 'row', gap: theme.spacing.sm, alignItems: 'flex-start' },
    keyPointNum: { fontWeight: '800', fontSize: 14, minWidth: 18, marginTop: 2 },
    keyPointText: { ...theme.typography.bodySmall, color: theme.colors.text, flex: 1, lineHeight: 20 },
    readyBtn: { borderRadius: theme.radius.xl, paddingVertical: theme.spacing.lg, alignItems: 'center', ...theme.shadow.md },
    readyBtnText: { ...theme.typography.h4, color: '#FFFFFF', fontWeight: '700' },
    explainHeader: { gap: theme.spacing.sm },
    explainTitle: { ...theme.typography.h2, color: theme.colors.text },
    explainInstructions: { ...theme.typography.body, color: theme.colors.textSecondary, lineHeight: 24 },
    modeToggle: {
      flexDirection: 'row',
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.md,
      padding: 4,
      borderWidth: 1, borderColor: theme.colors.border,
    },
    modeBtn: { flex: 1, paddingVertical: theme.spacing.sm, borderRadius: theme.radius.sm, alignItems: 'center' },
    modeBtnContent: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    modeBtnText: { ...theme.typography.bodyMedium, color: theme.colors.textSecondary, fontWeight: '600' },
    modeBtnActive: { color: '#FFFFFF' },
    voiceSection: { gap: theme.spacing.md },
    voiceCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.lg,
      gap: theme.spacing.md,
      alignItems: 'center',
      borderWidth: 1, borderColor: theme.colors.border,
      ...theme.shadow.sm,
    },
    liveBox: {
      width: '100%',
      backgroundColor: theme.colors.surfaceAlt,
      borderRadius: theme.radius.md,
      padding: theme.spacing.md,
      gap: theme.spacing.xs,
      borderWidth: 1, borderColor: theme.colors.error + '40',
    },
    liveHeader: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs },
    recDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.error },
    liveLabel: { ...theme.typography.caption, color: theme.colors.error, fontWeight: '700' },
    liveText: { ...theme.typography.bodySmall, color: theme.colors.text, lineHeight: 20, fontStyle: 'italic' },
    voiceHint: { ...theme.typography.bodySmall, color: theme.colors.textTertiary, textAlign: 'center', maxWidth: 280, lineHeight: 20 },
    transcriptCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.md,
      gap: theme.spacing.sm,
      borderWidth: 1, borderColor: theme.colors.border,
      ...theme.shadow.sm,
    },
    transcriptHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    transcriptTitleRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs },
    transcriptLabel: { ...theme.typography.bodyMedium, color: theme.colors.text, fontWeight: '700' },
    reRecordBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 4, paddingHorizontal: theme.spacing.sm },
    reRecordText: { ...theme.typography.caption, color: theme.colors.textSecondary, fontWeight: '600' },
    textSection: { gap: theme.spacing.xs },
    textArea: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      borderWidth: 1.5, borderColor: theme.colors.border,
      padding: theme.spacing.md,
      ...theme.typography.body,
      color: theme.colors.text,
      minHeight: 200, lineHeight: 24,
      width: '100%',
    },
    charCount: { ...theme.typography.caption, color: theme.colors.textTertiary, textAlign: 'right' },
    errorBox: {
      backgroundColor: theme.colors.errorLight,
      borderRadius: theme.radius.md,
      padding: theme.spacing.md,
      borderWidth: 1, borderColor: '#FECACA',
    },
    errorRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs },
    errorText: { ...theme.typography.bodySmall, color: theme.colors.error, flex: 1 },
    submitBtn: { borderRadius: theme.radius.xl, paddingVertical: theme.spacing.lg, alignItems: 'center', ...theme.shadow.md, marginTop: theme.spacing.sm },
    submitDisabled: { backgroundColor: theme.colors.border },
    submitBtnText: { ...theme.typography.h4, color: '#FFFFFF', fontWeight: '700' },
  });
}
