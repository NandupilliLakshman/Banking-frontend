// src/services/customerService.js
import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/customers";

export async function createCustomer(customerData) {
    try {
        // Convert numeric fields   
        const payload = {
            ...customerData,
            amount: Number(customerData.amount) // ✅ convert string -> number
        };

        const response = await fetch(`${API_BASE_URL}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
            credentials: "include", // ✅ send cookies if session is used
        });

        if (!response.ok) {
            // Try to read error message from backend
            const errorData = await response.json().catch(() => null);
            const errorMsg = errorData?.message || `Server error: ${response.status}`;
            throw new Error(errorMsg);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error creating account:", error);
        throw error;
    }
}





//const API_BASE_URL1 = "http://localhost:8080/api/customers";

// Login service
export const loginCustomer = async (email, password) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/login`,
            { email, password },
            { withCredentials: true } // important! sends/receives session cookie
        );

        return response.data; // contains customer + optional sessionId
    } catch (error) {
        throw error.response ? error.response.data : { message: "Network error" };
    }
};


//const API_BASE_URL2 = "http://localhost:8080/api/customers";

// ✅ Fetch dashboard data using session
export const getDashboardData = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/dashboard`, {
            withCredentials: true, // send session cookie
        });
        return response.data;
    } catch (error) {
        console.error("Dashboard fetch failed:", error);
        throw error.response ? error.response.data : { message: "Network error" };
    }
};


export const getProfileData = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/profile`, {
            withCredentials: true, // send session cookie
        });
        return response.data;
    } catch (error) {
        console.error("Profile fetch failed:", error);
        throw error.response ? error.response.data : { message: "Network error" };
    }
};


export const updateProfile = async (data) => {
    try {
        const response = await axios.put(
            `${API_BASE_URL}/profile/update`,
            data,
            {
                withCredentials: true,
            }
        );
        return response.data;
    } catch (error) {
        console.error("Profile update failed:", error);
        throw error.response ? error.response.data : { message: "Network error" };
    }
};
