// DeepSeek client used by the procurement assistant.
//
// The API key never ships with the site: the presenter pastes it into
// AI settings and it stays in this browser's localStorage. During local
// development a VITE_DEEPSEEK_API_KEY in .env.local is also accepted; it is
// ignored in production builds so it can't leak into a GitHub Pages deploy.

const STORAGE_KEY = "procuresmart-deepseek-key";
const CHANGE_EVENT = "deepseek-key-change";
const API_BASE = "https://api.deepseek.com";
export const DEEPSEEK_MODEL = "deepseek-chat";

export function getApiKey() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored;
  } catch {
    // Storage can be blocked (private mode); fall through to the dev key.
  }
  return import.meta.env.DEV ? import.meta.env.VITE_DEEPSEEK_API_KEY || "" : "";
}

export function hasApiKey() {
  return getApiKey().length > 0;
}

export function saveApiKey(key) {
  try {
    localStorage.setItem(STORAGE_KEY, key.trim());
  } finally {
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }
}

export function clearApiKey() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } finally {
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }
}

export function onApiKeyChange(listener) {
  window.addEventListener(CHANGE_EVENT, listener);
  return () => window.removeEventListener(CHANGE_EVENT, listener);
}

function describeError(status, body) {
  if (status === 401) return "The DeepSeek API key was rejected. Check it in AI settings.";
  if (status === 402) return "The DeepSeek account has no remaining balance.";
  if (status === 429) return "DeepSeek is rate limiting requests. Try again in a moment.";
  return `DeepSeek returned an error (${status}). ${body?.error?.message ?? ""}`.trim();
}

// Cheap call used by AI settings to confirm a key works.
export async function testApiKey(key) {
  const res = await fetch(`${API_BASE}/models`, { headers: { Authorization: `Bearer ${key.trim()}` } });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(describeError(res.status, body));
  }
  return true;
}

// Runs one assistant turn. The model may call tools several times before it
// answers; executeTool runs each call against the app and returns JSON-able data.
export async function runAgent({ system, history, userMessage, tools, executeTool, maxSteps = 6 }) {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error("Add a DeepSeek API key in AI settings to use the assistant.");

  const messages = [{ role: "system", content: system }, ...history, { role: "user", content: userMessage }];

  for (let step = 0; step < maxSteps; step++) {
    const res = await fetch(`${API_BASE}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model: DEEPSEEK_MODEL, messages, tools, tool_choice: "auto", temperature: 0.3 }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => null);
      throw new Error(describeError(res.status, body));
    }
    const data = await res.json();
    const message = data.choices?.[0]?.message;
    if (!message) throw new Error("DeepSeek returned an empty response.");
    messages.push(message);

    if (!message.tool_calls?.length) return message.content?.trim() || "Done.";

    for (const call of message.tool_calls) {
      let result;
      try {
        const args = call.function.arguments ? JSON.parse(call.function.arguments) : {};
        result = await executeTool(call.function.name, args);
      } catch (error) {
        result = { error: error instanceof Error ? error.message : String(error) };
      }
      messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(result) });
    }
  }
  return "I made the changes on the page. Ask me if you need anything else.";
}
