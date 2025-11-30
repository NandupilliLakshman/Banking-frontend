import axios from "axios";

const API_BASE = "http://localhost:8080/api/transaction";

export const deposit = (payload) => {
    return axios.post(`${API_BASE}/deposit`, payload);
};

export const withdraw = (payload) => {
    return axios.post(`${API_BASE}/withdraw`, payload);
};

export const transferSameBank = (payload) => {
    return axios.post(`${API_BASE}/samebanktransfer`, payload);
};

export const transferOtherBank = (payload) => {
    return axios.post(`${API_BASE}/diffbanktransfer`, payload);
};

export const getAllTransactions = () => {
    return axios.get(`${API_BASE}`, {
        withCredentials: true
    });
};
