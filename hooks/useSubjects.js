import { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import { SUBJECTS } from '../constants/subjects';

let _cache = null;

function normalize(row) {
  return {
    id: row.id,
    title: row.title,
    field: row.field,
    category: row.category,
    difficulty: row.difficulty,
    icon: row.icon,
    shortDescription: row.short_description,
    conceptSummary: row.concept_summary,
    keyPoints: Array.isArray(row.key_points) ? row.key_points : [],
    evaluationGuide: row.evaluation_guide,
  };
}

export function useSubjects() {
  const [subjects, setSubjects] = useState(_cache || SUBJECTS);
  const [loading, setLoading] = useState(!_cache);

  useEffect(() => {
    if (_cache) return;
    supabase
      .from('subjects')
      .select('id,title,field,category,difficulty,icon,short_description,concept_summary,key_points,evaluation_guide')
      .order('field')
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          const normalized = data.map(normalize);
          _cache = normalized;
          setSubjects(normalized);
        }
        setLoading(false);
      });
  }, []);

  const fields = ['All', ...new Set(subjects.map((s) => s.field))];
  return { subjects, fields, loading };
}

export async function getSubjectByIdAsync(id) {
  if (_cache) {
    const found = _cache.find((s) => s.id === id);
    if (found) return found;
  }

  const { data, error } = await supabase
    .from('subjects')
    .select('*')
    .eq('id', id)
    .single();

  if (!error && data) return normalize(data);

  return SUBJECTS.find((s) => s.id === id) || null;
}
