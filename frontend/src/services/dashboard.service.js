const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');

export const getDashboardStats = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard`);
  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    throw new Error(data?.message || `Failed to load dashboard stats (${response.status})`);
  }

  return data;
};
