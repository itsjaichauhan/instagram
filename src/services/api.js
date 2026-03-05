const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY;
const RAPIDAPI_HOST = import.meta.env.VITE_RAPIDAPI_HOST;

export async function getInstagramProfile(username) {
  if (!username || !username.trim()) {
    throw new Error("Username is required.");
  }

  const response = await fetch(`https://${RAPIDAPI_HOST}/api/instagram/userInfo`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-rapidapi-key": RAPIDAPI_KEY,
      "x-rapidapi-host": RAPIDAPI_HOST,
    },
    body: JSON.stringify({ username: username.trim() }),
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  if (!data?.result?.[0]?.user) {
    throw new Error("User not found or profile is unavailable.");
  }

  return data.result[0].user;
}
