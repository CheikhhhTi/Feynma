import { supabase } from './supabase';

async function getUserId() {
  const { data: { user } } = await supabase.auth.getUser();
  return user?.id ?? null;
}

export async function saveSession(session) {
  const userId = await getUserId();
  if (!userId) throw new Error('Not authenticated');

  const { score, passed, feedback, simplicity, accuracy, clarity, tips, missingConcepts } = session;

  const { error } = await supabase.from('sessions').insert({
    id: session.id,
    user_id: userId,
    subject_id: session.subjectId,
    subject_title: session.subjectTitle,
    score: score ?? 0,
    passed: passed ?? false,
    mode: session.mode ?? 'text',
    transcript: session.transcript ?? null,
    evaluation: { feedback, simplicity, accuracy, clarity, tips, missingConcepts },
    date: session.date ?? new Date().toISOString(),
  });

  if (error) throw new Error(error.message);
  return session.id;
}

export async function getSessions() {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .order('date', { ascending: false })
    .limit(100);

  if (error || !data) return [];
  return data.map(normalizeSession);
}

export async function getSessionById(id) {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) return null;
  return normalizeSession(data);
}

export async function getStats() {
  const { data, error } = await supabase
    .from('sessions')
    .select('score, passed, date')
    .order('date', { ascending: false });

  if (error || !data || data.length === 0) {
    return { totalSessions: 0, passedSessions: 0, totalScore: 0, streak: 0, longestStreak: 0, lastSessionDate: null };
  }

  const totalSessions = data.length;
  const passedSessions = data.filter((s) => s.passed).length;
  const totalScore = data.reduce((sum, s) => sum + (s.score || 0), 0);
  const streak = computeStreak(data);

  return {
    totalSessions,
    passedSessions,
    totalScore,
    streak,
    longestStreak: streak,
    lastSessionDate: data[0]?.date ?? null,
  };
}

export async function clearSessions() {
  const userId = await getUserId();
  if (!userId) return;
  await supabase.from('sessions').delete().eq('user_id', userId);
}

export function createSessionId() {
  return `session_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function normalizeSession(row) {
  return {
    id: row.id,
    subjectId: row.subject_id,
    subjectTitle: row.subject_title,
    score: row.score,
    passed: row.passed,
    mode: row.mode,
    transcript: row.transcript,
    date: row.date,
    ...(row.evaluation || {}),
  };
}

function getWeekStart(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - d.getDay());
  return d.toDateString();
}

function computeStreak(sessions) {
  if (sessions.length === 0) return 0;
  const thisWeek = getWeekStart(Date.now());
  const lastWeek = getWeekStart(Date.now() - 7 * 86400000);
  const lastSessionWeek = getWeekStart(sessions[0].date);
  if (lastSessionWeek !== thisWeek && lastSessionWeek !== lastWeek) return 0;
  const seenWeeks = new Set(sessions.map((s) => getWeekStart(s.date)));
  return seenWeeks.size;
}
