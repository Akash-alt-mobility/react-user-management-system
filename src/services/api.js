import axios from "axios";
const BASE_URL = "https://dummyjson.com/users";
export const getUsers = async () => {
  const response = await axios.get(`${BASE_URL}?limit=10`);
  return response.data;
};
export const getUser = async (id) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};
export const addUser = async (userData) => {
    const response = await axios.post(`${BASE_URL}/add`,userData);

    return response.data;
};

export const updateUser = async (id, userData) => {
  const response = await axios.put(`${BASE_URL}/${id}`, userData);
  return response.data;
};
export const deleteUser = async (id) => {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data;
};
export const searchUsers = async (query) => {
  const response = await axios.get(
    `${BASE_URL}/search?q=${query}`
  );

  return response.data;
};
