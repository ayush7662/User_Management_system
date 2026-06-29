import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export const userService = {
  async getAll() {
    return axios.get(API_URL);
  },

  async create(user) {
    return axios.post(API_URL, user);
  },

  async update(id, user) {
    return axios.put(`${API_URL}/${id}`, user);
  },

  async delete(id) {
    return axios.delete(`${API_URL}/${id}`);
  },
};

export const getUserApiUrl = () => API_URL;

