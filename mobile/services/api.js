const API_BASE_URL = "http://192.168.1.3:3000";

export const getSchools = async () => {
  const response = await fetch(`${API_BASE_URL}/schools`);
  if (!response.ok) {
    throw new Error("Failed to fetch schools");
  }
  return response.json();
};
