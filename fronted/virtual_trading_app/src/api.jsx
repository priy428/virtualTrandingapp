const API_URL = "http://localhost:5000/api"; // backend base URL

export async function apiRequest(endpoint, method = "GET", data, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: data ? JSON.stringify(data) : undefined,
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "API Error");
  return json;
}
