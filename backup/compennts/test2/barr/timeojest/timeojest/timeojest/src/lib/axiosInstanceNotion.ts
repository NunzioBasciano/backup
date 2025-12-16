import { API_URL } from "@/app/config";
import axios from "axios";

const axiosInstanceNotion = (token: string) =>
  axios.create({
    baseURL: API_URL,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      "Notion-Version": "2022-06-28",
    },
  });

export default axiosInstanceNotion;
