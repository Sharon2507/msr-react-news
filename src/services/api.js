
const configuredApiUrl = import.meta.env.VITE_API_URL;

const API_BASE_URL =
  configuredApiUrl && configuredApiUrl !== 'undefined'
    ? configuredApiUrl.replace(/\/+$/, '')
    : 'http://127.0.0.1:8000';

export async function apiRequest(endpoint, options = {}) {
  const token =
    localStorage.getItem('msr_access_token') ||
    sessionStorage.getItem('msr_access_token');

  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const responseText = await response.text();
    let result = null;

    if (responseText) {
      try {
        result = JSON.parse(responseText);
      } catch {
        result = responseText;
      }
    }

    if (!response.ok) {
      const message =
        typeof result === 'string'
          ? result
          : result?.detail ||
            result?.error?.message ||
            result?.message ||
            `Request failed: ${response.status}`;

      if (response.status === 401) {
        localStorage.removeItem('msr_access_token');
        sessionStorage.removeItem('msr_access_token');
      }

      throw new Error(message);
    }

    return result;
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);
    throw error;
  }
}
