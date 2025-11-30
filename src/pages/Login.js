import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginCustomer } from "../services/customerService";

export default function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.email || !form.password) {
            setMessage("⚠️ Please fill all fields");
            return;
        }

        try {
            const data = await loginCustomer(form.email, form.password);
            console.log("Login success:", data);

            setMessage("✅ Login successful!");

            // Optional: store customer info locally for UI
            localStorage.setItem("customer", JSON.stringify(data.customer));

            // Optional: store session ID if you returned it (for demo)
            localStorage.setItem("sessionId", data.sessionId);

            // redirect to dashboard
            setTimeout(() => navigate("/dashboard"), 1200);
        } catch (error) {
            console.error("Login failed:", error);
            setMessage(`❌ ${error.message || "Invalid credentials"}`);
        }
    };

    const container = {
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f2f6fc",
        overflow: "hidden",
    };

    const watermark = {
        position: "absolute",
        top: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        fontSize: "120px",
        fontWeight: "bold",
        color: "rgba(0, 0, 0, 0.05)",
        whiteSpace: "nowrap",
        userSelect: "none",
        pointerEvents: "none",
        zIndex: 1,
    };

    const card = {
        width: "400px",
        padding: "30px",
        borderRadius: "10px",
        backgroundColor: "#fff",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        textAlign: "center",
        zIndex: 2,
    };

    const input = {
        width: "90%",
        padding: "10px",
        margin: "8px 0",
        borderRadius: "5px",
        border: "1px solid #ccc",
        fontSize: "14px",
    };

    const button = {
        padding: "10px 20px",
        marginTop: "10px",
        width: "95%",
        backgroundColor: "#007bff",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        fontSize: "16px",
    };

    const linkButton = {
        padding: "10px 20px",
        width: "95%",
        backgroundColor: "#28a745",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        marginTop: "15px",
        fontSize: "16px",
    };

    return (
        <div style={container}>
            <div style={watermark}>Prime National Bank</div>

            <div style={card}>
                <h2>Welcome to Prime National Bank 🏦</h2>
                <p style={{ color: "#555" }}>Login or Create an Account</p>

                <form onSubmit={handleSubmit}>
                    <input
                        style={input}
                        name="email"
                        type="email"
                        placeholder="Email"
                        onChange={handleChange}
                        required
                    />
                    <input
                        style={input}
                        name="password"
                        type="password"
                        placeholder="Password"
                        onChange={handleChange}
                        required
                    />
                    <button type="submit" style={button}>
                        Login
                    </button>
                </form>

                <button style={linkButton} onClick={() => navigate("/createaccount")}>
                    Create a New Account
                </button>

                {message && (
                    <p style={{ marginTop: "10px", color: "#333", fontWeight: "500" }}>
                        {message}
                    </p>
                )}
            </div>
        </div>
    );
}
