import { FRONTEND_URL } from "@/app/config";
import { manageError } from "@/function/manageError";
import axios from "axios";

export const fetchProjectTasks = async () => {
  try {
    const { data } = await axios.get(`${FRONTEND_URL}/api/float/project-tasks`);
    return data;
  } catch (error) {
    manageError(error);
  }
};
