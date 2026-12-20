
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";
import { JournalContext } from "../../context/JournalContext";
import { SettingsContext } from "../../context/SettingsContext";

import Calendar from "../../components/Calendar";
import EntryCard from "../../components/EntryCard";
import NavbarPrivate from "../../components/NavbarPrivate";

import "../../styles/Dashboard.css";

const affirmationsList = [
    "You are capable of amazing things.",
    "Breathe in the good, exhale the bad.",
    "Every step you take is a step forward.",
    "Your feelings are valid and matter.",
    "You are stronger than your storm.",
    "Give yourself permission to rest.",
    "You bring light into the universe.",
    "It's okay to not be okay right now.",
    "Trust the timing of your life.",
    "You are enough, just as you are."
];

const Dashboard = () => {
    // Get shared information from contexts
    const { user } = useContext(AuthContext);
    const { entries, getAnalytics } = useContext(JournalContext);
    const { showAffirmations } = useContext(SettingsContext);

    // Store values that can change
    const [activeTab, setActiveTab] = useState("weekly");
    const [selectedDate, setSelectedDate] = useState(null);
    const [affIdx, setAffIdx] = useState(0);

    // Rotate affirmations every 30 seconds
    useEffect(() => {
        if (!showAffirmations) return;

        const interval = setInterval(() => {
            setAffIdx(prev => (prev + 1) % affirmationsList.length);
        }, 30000);

        return () => clearInterval(interval);
    }, [showAffirmations]);

    // Get mood statistics
    const stats = getAnalytics() || {};

    // Count mood check-ins for the week
    const weeklyMoodCount = stats.weekly
        ? Object.values(stats.weekly).reduce(
            (total, count) => total + count,
            0
        )
        : 0;

    // Filter journal entries when a calendar date is selected
    const displayedEntries = selectedDate
        ? entries.filter(entry => entry.date === selectedDate)
        : entries;

    // Display the mood graph
    const renderMoods = (periodStats) => {
        if (!periodStats || Object.keys(periodStats).length === 0) {
            return (
                <div className="no-moods">
                    <p>No mood data yet.</p>
                </div>
            );
        }

        const maxCount = Math.max(...Object.values(periodStats));

        return (
            <div className="mood-bar-graph">
                {Object.entries(periodStats).map(([mood, count]) => (
                    <div key={mood} className="mood-bar-row">

                        <div className="mood-label">
                            <span>{mood}</span>
                            <span className="mood-number">{count}</span>
                        </div>

                        <div className="mood-bar-track">
                            <div
                                className="mood-bar-fill"
                                style={{
                                    width: `${(count / maxCount) * 100}%`,
                                    backgroundColor: "var(--theme-primary)"
                                }}
                            />
                        </div>

                    </div>
                ))}
            </div>
        );
    };

    return (
        <>
            <NavbarPrivate />

            <main className="dashboard-page">
                <div className="dashboard-container">

                    {/* WELCOME */}

                    <header className="dashboard-header">

                        <div className="welcome-content">
                            <p className="dashboard-eyebrow">
                                YOUR PERSONAL SPACE
                            </p>

                            <h1 className="dashboard-title">
                                Welcome back, {user?.name || "Moon Child"} 🌙
                            </h1>

                            <p className="dashboard-subtitle">
                                Take a breath. You're right where you need to be.
                            </p>
                        </div>

                        <Link to="/write" className="btn-write">
                            + New entry
                        </Link>

                    </header>


                    {/* AFFIRMATION */}

                    {showAffirmations && (
                        <section className="dashboard-affirmation">
                            <span className="section-eyebrow">
                                A THOUGHT FOR TODAY
                            </span>

                            <p>
                                "{affirmationsList[affIdx]}"
                            </p>
                        </section>
                    )}


                    {/* SMALL STATISTICS */}

                    <section className="dashboard-overview">

                        <div className="overview-item">
                            <span>Total entries</span>
                            <strong>{entries.length}</strong>
                        </div>

                        <div className="overview-divider" />

                        <div className="overview-item">
                            <span>This week</span>
                            <strong>{weeklyMoodCount}</strong>
                        </div>

                        <div className="overview-divider" />

                        <div className="overview-item">
                            <span>Current view</span>
                            <strong>{selectedDate ? "1 day" : "All entries"}</strong>
                        </div>

                    </section>


                    {/* MAIN CONTENT */}

                    <div className="dashboard-content">


                        {/* LEFT: JOURNAL ENTRIES */}

                        <section className="entries-section">

                            <div className="section-heading">

                                <div>
                                    <p className="section-eyebrow">
                                        YOUR WRITING
                                    </p>

                                    <h2>
                                        {selectedDate
                                            ? `Entries for ${selectedDate}`
                                            : "Your journal"}
                                    </h2>
                                </div>

                                {selectedDate && (
                                    <button
                                        className="clear-filter"
                                        onClick={() => setSelectedDate(null)}
                                    >
                                        Clear filter
                                    </button>
                                )}

                            </div>


                            {displayedEntries.length === 0 ? (

                                <div className="no-entries">
                                    <h3>It's quiet here.</h3>

                                    <p>
                                        Ready to write your first entry?
                                    </p>

                                    <Link
                                        to="/write"
                                        className="empty-write-link"
                                    >
                                        Start writing →
                                    </Link>
                                </div>

                            ) : (

                                <div className="entries-list">
                                    {displayedEntries.map(entry => (
                                        <EntryCard
                                            key={entry.id}
                                            entry={entry}
                                        />
                                    ))}
                                </div>

                            )}

                        </section>


                        {/* RIGHT: MOOD AND CALENDAR */}

                        <aside className="dashboard-sidebar">


                            {/* MOOD TRACKER */}

                            <section className="dashboard-analytics">

                                <div className="section-heading">
                                    <div>
                                        <p className="section-eyebrow">
                                            YOUR EMOTIONS
                                        </p>

                                        <h2>Mood journey</h2>
                                    </div>
                                </div>


                                <div className="analytics-tabs">

                                    <button
                                        onClick={() => setActiveTab("weekly")}
                                        className={activeTab === "weekly" ? "active" : ""}
                                    >
                                        Week
                                    </button>

                                    <button
                                        onClick={() => setActiveTab("monthly")}
                                        className={activeTab === "monthly" ? "active" : ""}
                                    >
                                        Month
                                    </button>

                                    <button
                                        onClick={() => setActiveTab("yearly")}
                                        className={activeTab === "yearly" ? "active" : ""}
                                    >
                                        Year
                                    </button>

                                    <button
                                        onClick={() => setActiveTab("fiveYearly")}
                                        className={activeTab === "fiveYearly" ? "active" : ""}
                                    >
                                        5 Yr
                                    </button>

                                </div>


                                <div className="analytics-content">
                                    {renderMoods(stats[activeTab])}
                                </div>

                            </section>


                            {/* CALENDAR */}

                            <section className="dashboard-calendar">

                                <div className="section-heading">
                                    <div>
                                        <p className="section-eyebrow">
                                            YOUR DAYS
                                        </p>

                                        <h2>Journal calendar</h2>
                                    </div>
                                </div>

                                <Calendar
                                    entries={entries}
                                    selectedDate={selectedDate}
                                    onSelectDate={setSelectedDate}
                                />

                            </section>

                        </aside>

                    </div>

                </div>
            </main>
        </>
    );
};

export default Dashboard;
