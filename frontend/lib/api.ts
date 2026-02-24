const getBaseUrl = () => process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function uploadDocument(
  file: File
): Promise<{ message?: string; error?: string }> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch(`${getBaseUrl()}/upload`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}

export async function sendMessage(
  message: string
): Promise<{ response: string }> {
  const res = await fetch(`${getBaseUrl()}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  return res.json();
}

export async function clearDocuments(): Promise<void> {
  await fetch(`${getBaseUrl()}/delete_files`, { method: "DELETE" });
}
