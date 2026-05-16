import * as SecureStore from 'expo-secure-store';

const ANTHROPIC_KEY = 'feynma_anthropic_key';
const OPENAI_KEY = 'feynma_openai_key';

export async function saveAnthropicKey(key) {
  await SecureStore.setItemAsync(ANTHROPIC_KEY, key);
}

export async function getAnthropicKey() {
  return SecureStore.getItemAsync(ANTHROPIC_KEY);
}

export async function saveOpenAIKey(key) {
  await SecureStore.setItemAsync(OPENAI_KEY, key);
}

export async function getOpenAIKey() {
  return SecureStore.getItemAsync(OPENAI_KEY);
}

export async function deleteAnthropicKey() {
  await SecureStore.deleteItemAsync(ANTHROPIC_KEY);
}

export async function deleteOpenAIKey() {
  await SecureStore.deleteItemAsync(OPENAI_KEY);
}

export async function getApiKeys() {
  const [anthropic, openai] = await Promise.all([getAnthropicKey(), getOpenAIKey()]);
  return { anthropic: anthropic || null, openai: openai || null };
}

export function maskKey(key) {
  if (!key || key.length < 8) return '••••••••';
  return `${key.slice(0, 7)}...${key.slice(-4)}`;
}
