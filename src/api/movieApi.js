import axios from "axios";

const API_KEY = process.env.REACT_APP_API_KEY;

const movieApi = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL,
});

movieApi.interceptors.request.use((config) => {
  config.params = {
    ...config.params,
    api_key: API_KEY,
  };

  console.log("BASE URL:", config.baseURL);
  console.log("URL:", config.url);
  console.log("PARAMS:", config.params);

  return config;
});

export default movieApi;