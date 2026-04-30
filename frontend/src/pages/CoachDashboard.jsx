import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getCoachClients, getClientDetailForCoach } from "../services/api";
import ClientRow from "../components/ClientRow";
import AdherenceChart from "../components/AdherenceChart";
import GoalCard from "../components/GoalCard";

export default function CoachDashboard() {
  const { user } = useAuth();
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [clientDetail, setClientDetail] = useState(null);
  const [activeTab, setActiveTab] = useState("summary");
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const data = await getCoachClients(user.id);
        setClients(data || []);
        if (data && data.length > 0) {
          setSelectedClient(data[0]);
        }
      } catch (err) {
        console.error("Failed to load clients", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  useEffect(() => {
    if (!selectedClient) return;
    setDetailLoading(true);
    (async () => {
      try {
        const detail = await getClientDetailForCoach(selectedClient.id);
        setClientDetail(detail);
      } catch (err) {
        console.error("Failed to load client detail", err);
      } finally {
        setDetailLoading(false);
      }
    })();
  }, [selectedClient]);

  const tabs = ["summary", "goals", "transcripts"];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400 text-sm">Loading clients...</div>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      {/* Left panel: client roster */}
      <div className="w-72 flex-shrink-0 bg-white border-r border-gray-100 flex flex-col">
        <div className="px-4 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-800">Clients</h2>
          <p className="text-xs text-gray-400">{clients.length} total</p>
        </div>
        <div className="flex-1 overflow-y-auto px-2 py-2 flex flex-col gap-1">
          {clients.map((client) => (
            <ClientRow
              key={client.id}
              client={client}
              isSelected={selectedClient?.id === client.id}
              onClick={() => {
                setSelectedClient(client);
                setActiveTab("summary");
              }}
            />
          ))}
        </div>
      </div>

      {/* Right panel: client detail */}
      <div className="flex-1 overflow-y-auto">
        {!selectedClient ? (
          <div className="flex items-center justify-center h-full text-gray-400 text-sm">
            Select a client to view details
          </div>
        ) : (
          <div className="flex flex-col gap-0">
            {/* Client header */}
            <div className="bg-white border-b border-gray-100 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                  {selectedClient.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <h2 className="font-bold text-gray-800">{selectedClient.name}</h2>
                  <p className="text-sm text-gray-500">{selectedClient.email}</p>
                </div>
                {selectedClient.stats && (
                  <div className="ml-auto flex gap-4 text-center">
                    <div>
                      <p className="text-lg font-bold text-blue-500">
                        {selectedClient.stats.adherencePercent}%
                      </p>
                      <p className="text-xs text-gray-400">Adherence</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold text-orange-500">
                        {selectedClient.stats.streakDays}d
                      </p>
                      <p className="text-xs text-gray-400">Streak</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold text-green-500">
                        {selectedClient.stats.completionPercent}%
                      </p>
                      <p className="text-xs text-gray-400">Completion</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Tabs */}
              <div className="flex gap-1 mt-4">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${
                      activeTab === tab
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-500 hover:bg-gray-50"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {detailLoading ? (
              <div className="flex items-center justify-center h-48">
                <div className="text-gray-400 text-sm">Loading...</div>
              </div>
            ) : (
              <div className="p-6 flex flex-col gap-4">
                {/* Summary Tab */}
                {activeTab === "summary" && clientDetail && (
                  <>
                    {/* Weekly Summary Card */}
                    {clientDetail.extraction && (
                      <div className="bg-white rounded-2xl shadow-sm p-5">
                        <h3 className="font-semibold text-gray-800 mb-3">
                          Latest Session Summary
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4">
                          {clientDetail.extraction.summary}
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                          {clientDetail.extraction.barriers?.length > 0 && (
                            <div>
                              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                                Barriers
                              </p>
                              <ul className="flex flex-col gap-1">
                                {clientDetail.extraction.barriers.map((b, i) => (
                                  <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                                    {b}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {clientDetail.extraction.lifestyleNotes?.length > 0 && (
                            <div>
                              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                                Preferences
                              </p>
                              <ul className="flex flex-col gap-1">
                                {clientDetail.extraction.lifestyleNotes.map((n, i) => (
                                  <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                                    {n}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Adherence Trend Chart */}
                    {clientDetail.stats?.adherenceTrend && (
                      <div className="bg-white rounded-2xl shadow-sm p-5">
                        <h3 className="font-semibold text-gray-800 mb-3">
                          Adherence Trend (6 Weeks)
                        </h3>
                        <AdherenceChart trend={clientDetail.stats.adherenceTrend} />
                      </div>
                    )}

                    {/* Upcoming Activities */}
                    {clientDetail.stats?.upcomingActivities?.length > 0 && (
                      <div className="bg-white rounded-2xl shadow-sm p-5">
                        <h3 className="font-semibold text-gray-800 mb-3">
                          Upcoming Activities
                        </h3>
                        <ul className="flex flex-col gap-2">
                          {clientDetail.stats.upcomingActivities.map((act, i) => (
                            <li key={i} className="flex items-center justify-between text-sm">
                              <span className="text-gray-700 font-medium">{act.label}</span>
                              <span className="text-gray-400 text-xs">{act.date}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}

                {/* Goals Tab */}
                {activeTab === "goals" && clientDetail?.stats?.currentGoals && (
                  <div className="bg-white rounded-2xl shadow-sm p-5">
                    <h3 className="font-semibold text-gray-800 mb-3">Current Goals</h3>
                    <div className="flex flex-col gap-2">
                      {clientDetail.stats.currentGoals.map((g, i) => (
                        <GoalCard key={i} goal={g} />
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <p className="text-xs text-gray-400 italic">
                        Read-only view. Goals are set during coaching sessions.
                      </p>
                    </div>
                  </div>
                )}

                {/* Transcripts Tab */}
                {activeTab === "transcripts" && clientDetail?.sessions && (
                  <div className="bg-white rounded-2xl shadow-sm p-5">
                    <h3 className="font-semibold text-gray-800 mb-3">
                      Session Transcripts
                    </h3>
                    <div className="flex flex-col gap-3">
                      {clientDetail.sessions.map((s) => {
                        const d = new Date(s.date);
                        return (
                          <div
                            key={s.id}
                            className="flex items-start gap-3 p-3 rounded-xl bg-gray-50"
                          >
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center text-xs font-bold flex-shrink-0">
                              {d.getDate()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-700">
                                {d.toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })}
                                <span className="text-gray-400 font-normal ml-2">
                                  {s.duration} min
                                </span>
                              </p>
                              <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                                {s.transcriptSummary}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
