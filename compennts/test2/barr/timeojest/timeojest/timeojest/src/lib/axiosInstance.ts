import axios from "axios";
import { BASE_URL } from "@/app/config";

const axiosInstance = (token: string) =>
  axios.create({
    baseURL: BASE_URL,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      "User-Agent": "Glenn's People Import Integration",
    },
  });

export default axiosInstance;
