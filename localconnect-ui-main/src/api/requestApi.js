import axios from "axios";

const API = "http://localhost:5000/api/requests";

export const createRequest = (data) => axios.post(API, data);
export const getRequests = () => axios.get(API);