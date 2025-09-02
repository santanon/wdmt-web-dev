/* eslint-disable no-self-assign */
import axios from "axios";

const get = async (path: string) => {
  const res = await axios.get(`${import.meta.env.VITE_BASE_URL}${path}`);
  return res.data;
};

let APIService = {
  get: get,
};

export default APIService = APIService;
