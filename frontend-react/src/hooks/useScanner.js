import { useState } from "react";
import { useAppContext } from "../context/AppContext";

const API_BASE_URL = "/api";

export const useScanner = () => {
  const [loading, setLoading] = useState(false);
  const { mode, lang, addHistory, addXp } = useAppContext();

  const scan = async (type, endpoint, bodyKey, value) => {
    if (!value) return null;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [bodyKey]: value, mode, lang }),
      });
      const data = await res.json();

      // Simulate network delay for effect
      await new Promise((r) => setTimeout(r, 800));

      if (data) {
        addHistory({
          type,
          value,
          classification:
            data.classification || (data.strength ? "Safe" : "Risky"),
          score: data.score,
        });

        if (type === "Password" && data.strength === "Strong") {
          addXp(20, "Master Keysmith");
        } else {
          addXp(10);
        }
      }

      return data;
    } catch (error) {
      console.error(`Error scanning ${type}:`, error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { scan, loading };
};
