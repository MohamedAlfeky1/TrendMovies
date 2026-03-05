import i18n from "@/i18n";
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: "f826f8b49280d739b8799fe9b8a4109f",
    include_adult: false,
    language: i18n.language === 'ar' ? 'ar-SA' : 'en-US'
  },
});

export default axiosInstance;
