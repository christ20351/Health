import axios from "axios";
import { useRouter } from "expo-router";

// export const setAxiosRouter = (routerInstance: NextRouter) => {
//   router = routerInstance;
// };

export const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/",
  withCredentials: true
});

axiosInstance.interceptors.response.use(
  (response) => response ,
  async (error) => {
    const originalRequest = error.config;
    console.log(error)
    if(error.response.status === 401 && !originalRequest._retry){
      originalRequest._retry = true;
      const router = useRouter()
      if (router) {
        router.push("/auth/login/user");
      }
      return Promise.reject(error);
    }
    return Promise.reject(error);
  }
)
export default axiosInstance;