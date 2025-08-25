import axios from "axios";
const axiosInstsnce = axios.create({
  baseURL: "https://dummyjson.com",
});

export default axiosInstsnce;
