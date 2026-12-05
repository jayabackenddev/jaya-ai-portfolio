const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export type ChatHistoryItem = {
  role: "user" | "assistant";
  content: string;
};

export async function sendChat(
  message: string,
  mode: string,
  history: ChatHistoryItem[],
  file?: File | null
): Promise<string> {
  const form = new FormData();
  form.append("message", message);
  form.append("mode", mode);
  form.append("history", JSON.stringify(history.slice(-8)));
  if (file) form.append("file", file);

  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    body: form
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.detail || "The AI service could not respond.");
  return data.answer as string;
}

export async function sendCallback(payload: {
  name: string;
  email: string;
  message: string;
  consent: boolean;
}): Promise<string> {
  const form = new FormData();
  Object.entries(payload).forEach(([key, value]) => form.append(key, String(value)));

  const response = await fetch(`${API_URL}/api/contact`, {
    method: "POST",
    body: form
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.detail || "Could not send your request.");
  return data.message as string;
}
