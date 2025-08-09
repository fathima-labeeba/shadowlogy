import { useState, useEffect } from "react";

const SESSION_KEY = "shadowlogy_session_id";

function generateSessionId() {
  return crypto.randomUUID();
}

export function useSession() {
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    // This code runs only on the client, so `window` is safe to use.
    const storedSessionId = localStorage.getItem(SESSION_KEY);
    if (storedSessionId) {
      setSessionId(storedSessionId);
    } else {
      const newSessionId = generateSessionId();
      localStorage.setItem(SESSION_KEY, newSessionId);
      setSessionId(newSessionId);
    }
  }, []);

  return { sessionId };
}
