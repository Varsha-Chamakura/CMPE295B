import axios from "axios";
import {
  mockLogin,
  getStatsForClient,
  getSessionsForClient,
  getExtractionForSession,
  getClientsForCoach,
  mockClientStats,
  mockSessions,
  mockExtractions,
} from "./mockData";

const USE_MOCK = process.env.REACT_APP_USE_MOCK !== "false";
const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const apiClient = axios.create({ baseURL: BASE_URL });

apiClient.interceptors.request.use((config) => {
  const stored = localStorage.getItem("fittrack_user");
  if (stored) {
    const user = JSON.parse(stored);
    config.headers.Authorization = `Bearer mock_token_${user.id}`;
  }
  return config;
});

const tryApi = async (apiCall, fallback) => {
  if (USE_MOCK) return fallback();
  try {
    return await apiCall();
  } catch {
    return fallback();
  }
};

export const login = async (email, password) => {
  return tryApi(
    async () => {
      const res = await apiClient.post("/login", { email, password });
      return res.data;
    },
    () => mockLogin(email)
  );
};

export const getClientDashboard = async (clientId) => {
  return tryApi(
    async () => {
      const res = await apiClient.get(`/dashboard/${clientId}`);
      return res.data;
    },
    () => getStatsForClient(clientId)
  );
};

export const getGoals = async (clientId) => {
  return tryApi(
    async () => {
      const res = await apiClient.get(`/goals/${clientId}`);
      return res.data;
    },
    () => {
      const stats = getStatsForClient(clientId);
      return stats ? stats.currentGoals : [];
    }
  );
};

export const getSessions = async (clientId) => {
  return tryApi(
    async () => {
      const res = await apiClient.get(`/sessions/${clientId}`);
      return res.data;
    },
    () => getSessionsForClient(clientId)
  );
};

export const getSessionDetail = async (sessionId) => {
  return tryApi(
    async () => {
      const res = await apiClient.get(`/session/${sessionId}`);
      return res.data;
    },
    () => {
      const session = mockSessions.find((s) => s.id === sessionId);
      const extraction = getExtractionForSession(sessionId);
      return { session, extraction };
    }
  );
};

export const getCoachClients = async (coachId) => {
  return tryApi(
    async () => {
      const res = await apiClient.get(`/coach/${coachId}/clients`);
      return res.data;
    },
    () => {
      const clients = getClientsForCoach(coachId);
      return clients.map((c) => ({
        ...c,
        stats: mockClientStats[c.id] || null,
      }));
    }
  );
};

export const getClientDetailForCoach = async (clientId) => {
  return tryApi(
    async () => {
      const res = await apiClient.get(`/dashboard/${clientId}`);
      return res.data;
    },
    () => {
      const stats = getStatsForClient(clientId);
      const sessions = getSessionsForClient(clientId);
      const latestSession = sessions[sessions.length - 1];
      const extraction = latestSession
        ? getExtractionForSession(latestSession.id)
        : null;
      return { stats, sessions, extraction };
    }
  );
};
