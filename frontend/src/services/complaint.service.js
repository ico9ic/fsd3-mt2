const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');

const handleResponse = async (response) => {
  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    throw new Error(data?.message || `Request failed with status ${response.status}`);
  }

  return data;
};

export const COMPLAINT_CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

export const COMPLAINT_STATUSES = ['Pending', 'In Progress', 'Resolved'];

export const getComplaints = async ({ rollNumber = '', category = '', status = '' } = {}) => {
  const params = new URLSearchParams();
  if (rollNumber.trim()) params.append('rollNumber', rollNumber.trim());
  if (category && category !== 'All') params.append('category', category);
  if (status && status !== 'All') params.append('status', status);

  const query = params.toString();
  const response = await fetch(`${API_BASE_URL}/complaints${query ? `?${query}` : ''}`);
  return handleResponse(response);
};

export const getComplaintById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`);
  return handleResponse(response);
};

export const createComplaint = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/complaints`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
};

export const updateComplaint = async (id, payload) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
};

export const deleteComplaint = async (id) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};
