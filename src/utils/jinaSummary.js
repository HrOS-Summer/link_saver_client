// Create this file if you haven't
export async function fetchJinaSummary(url) {
  const encoded = encodeURIComponent(url);
  const res = await fetch(`https://r.jina.ai/${encoded}`);
  if (!res.ok) throw new Error("Failed to fetch summary from Jina");
  return await res.text();
}
