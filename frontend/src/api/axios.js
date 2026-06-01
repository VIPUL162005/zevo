// Mock axios-style instance — returns mock data instead of real HTTP calls
// Replace baseURL and interceptors when the FastAPI backend is ready

export const api = {
  get: async (url) => {
    await delay(300);
    return { data: null, status: 200 };
  },
  post: async (url, body) => {
    await delay(400);
    return { data: null, status: 200 };
  },
};

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export default api;
