
import { createContext, useContext, useEffect, useState } from "react";
import { apiFetch } from "../api";
import { AuthContext } from "./AuthContext";

export const JournalContext = createContext(null);

export const JournalProvider = ({ children }) => {
    const { user } = useContext(AuthContext);

    const [entries, setEntries] = useState([]);

    // Fetch existing journal entries
    const fetchEntries = async () => {
        try {
            const token = localStorage.getItem("moon_journal_token");

            if (!token) {
                setEntries([]);
                return;
            }

            const res = await apiFetch("/api/entries", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await res.json();

            if (res.ok) {
                setEntries(data);
            } else {
                console.error("Error fetching entries:", data);
            }

        } catch (err) {
            console.error("Error fetching entries:", err);
        }
    };

    // Load entries when the user logs in
    useEffect(() => {
        if (user?.id) {
            fetchEntries();
        } else {
            setEntries([]);
        }
    }, [user?.id]);

    // Add a new journal entry
    const addEntry = async (entry) => {
        try {
            const token = localStorage.getItem("moon_journal_token");

            if (!token) {
                throw new Error("You must be logged in to save an entry.");
            }

            const res = await apiFetch("/api/entries", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(entry)
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || data.error || "Could not save your entry.");
            }

            // Add the saved entry to the existing entries
            setEntries(prev => [data, ...prev]);

            return data;

        } catch (err) {
            console.error("Error adding entry:", err);
            throw err;
        }
    };

    // Calculate mood analytics
    const getAnalytics = () => {
        const now = new Date();

        const stats = {
            weekly: {},
            monthly: {},
            yearly: {},
            fiveYearly: {}
        };

        const addMood = (period, mood) => {
            stats[period][mood] = (stats[period][mood] || 0) + 1;
        };

        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth();

        entries.forEach(entry => {
            const eDate = new Date(entry.date);
            const eYear = eDate.getFullYear();
            const eMonth = eDate.getMonth();

            const diffTime = Math.abs(now - eDate);
            const diffDays = Math.ceil(
                diffTime / (1000 * 60 * 60 * 24)
            );

            const mood = entry.mood;

            if (diffDays <= 7) {
                addMood("weekly", mood);
            }

            if (eYear === currentYear && eMonth === currentMonth) {
                addMood("monthly", mood);
            }

            if (eYear === currentYear) {
                addMood("yearly", mood);
            }

            if (currentYear - eYear >= 0 && currentYear - eYear < 5) {
                addMood("fiveYearly", mood);
            }
        });

        return stats;
    };

    return (
        <JournalContext.Provider
            value={{
                entries,
                addEntry,
                getAnalytics
            }}
        >
            {children}
        </JournalContext.Provider>
    );
};
