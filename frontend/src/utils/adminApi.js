export async function postToAdmin(path, body) {
  const response = await fetch(`http://localhost:5000/api/admin${path}`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "We couldn't save the details. Please try again.");
  }

  return data;
}