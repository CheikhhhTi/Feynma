const BASE_URL = 'https://api.openalex.org';

// Fetches advanced academic concepts (level 4-5) from OpenAlex
export async function fetchAdvancedConcepts(field = null, limit = 20) {
  let url = `${BASE_URL}/concepts?select=display_name,description,level,works_count&filter=level:4,5&sort=works_count:desc&per-page=${limit}`;
  if (field) {
    url += `&filter=ancestors.display_name:${encodeURIComponent(field)}`;
  }

  const response = await fetch(url, {
    headers: { 'User-Agent': 'Feynma/1.0 (mailto:app@feynma.io)' },
  });

  if (!response.ok) throw new Error('Could not fetch subjects from OpenAlex.');

  const data = await response.json();
  return (data.results || []).map((c) => ({
    id: `oa_${c.id?.split('/').pop()}`,
    title: c.display_name,
    shortDescription: c.description || 'An advanced academic concept.',
    worksCount: c.works_count,
    level: c.level,
    source: 'openalex',
  }));
}

// Searches OpenAlex concepts by keyword
export async function searchConcepts(query, limit = 10) {
  const url = `${BASE_URL}/concepts?search=${encodeURIComponent(query)}&select=display_name,description,level&filter=level:3,4,5&per-page=${limit}`;

  const response = await fetch(url, {
    headers: { 'User-Agent': 'Feynma/1.0 (mailto:app@feynma.io)' },
  });

  if (!response.ok) return [];

  const data = await response.json();
  return (data.results || []).map((c) => ({
    id: `oa_${c.id?.split('/').pop()}`,
    title: c.display_name,
    shortDescription: c.description || '',
    level: c.level,
    source: 'openalex',
  }));
}
