// `import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { createCustomer } from "../services/customerService"; // ✅ Import service

// export default function CreateAccount() {
//     const navigate = useNavigate();
//     const [form, setForm] = useState({
//         name: "",
//         phone: "",
//         email: "",
//         password: "",
//         address: "",
//     });

//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");

//     const handleChange = (e) => {
//         setForm({ ...form, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError("");

//         try {
//             const response = await createCustomer(form); // ✅ Call backend API
//             console.log("API Response:", response);
//             alert("Account created successfully!");
//             navigate("/login");
//         } catch (err) {
//             console.error(err);
//             setError("Failed to create account. Please try again.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     // --- Inline CSS styles ---
//     const containerStyle = {
//         position: "relative",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         height: "100vh",          // same as login page
//         backgroundColor: "#f2f6fc", // same as login page
//         overflow: "hidden",
//     };

//     const watermark = {
//         position: "absolute",
//         top: "20px",            // top position
//         left: "50%",
//         transform: "translateX(-50%)",  // horizontal center
//         fontSize: "120px",      // large size
//         fontWeight: "bold",
//         color: "rgba(0, 0, 0, 0.05)", // faint watermark
//         whiteSpace: "nowrap",
//         userSelect: "none",
//         pointerEvents: "none",
//         zIndex: 1,              // behind the form
//     };

//     const formStyle = {
//         background: "#fff",
//         padding: "30px 40px",
//         borderRadius: "10px",
//         boxShadow: "0 0 10px rgba(0,0,0,0.1)",
//         width: "350px",
//         zIndex: 2, // above watermark
//     };

//     const inputStyle = {
//         width: "100%",
//         padding: "10px",
//         margin: "8px 0",
//         borderRadius: "5px",
//         border: "1px solid #ccc",
//         fontSize: "14px",
//     };

//     const buttonStyle = {
//         width: "100%",
//         padding: "10px",
//         backgroundColor: "#2563eb",
//         color: "white",
//         border: "none",
//         borderRadius: "5px",
//         cursor: "pointer",
//         fontSize: "16px",
//     };

//     const titleStyle = {
//         textAlign: "center",
//         marginBottom: "15px",
//         color: "#2563eb",
//     };

//     return (
//         <div style={containerStyle}>
//             {/* Watermark text */}
//             <div style={watermark}>Prime National Bank</div>

//             <form style={formStyle} onSubmit={handleSubmit}>
//                 <h2 style={titleStyle}>Create Account</h2>

//                 {error && (
//                     <p style={{ color: "red", fontSize: "14px", textAlign: "center" }}>
//                         {error}
//                     </p>
//                 )}

//                 <input
//                     style={inputStyle}
//                     type="text"
//                     name="name"
//                     placeholder="Full Name"
//                     value={form.name}
//                     onChange={handleChange}
//                     required
//                 />
//                 <input
//                     style={inputStyle}
//                     type="tel"
//                     name="phone"
//                     placeholder="Phone Number"
//                     value={form.phone}
//                     onChange={handleChange}
//                     required
//                 />
//                 <input
//                     style={inputStyle}
//                     type="email"
//                     name="email"
//                     placeholder="Email"
//                     value={form.email}
//                     onChange={handleChange}
//                     required
//                 />
//                 <input
//                     style={inputStyle}
//                     type="password"
//                     name="password"
//                     placeholder="Password"
//                     value={form.password}
//                     onChange={handleChange}
//                     required
//                 />
//                 <textarea
//                     style={{ ...inputStyle, height: "70px" }}
//                     name="address"
//                     placeholder="Address"
//                     value={form.address}
//                     onChange={handleChange}
//                     required
//                 />

//                 <button type="submit" style={buttonStyle} disabled={loading}>
//                     {loading ? "Creating Account..." : "Create Account"}
//                 </button>

//                 <p style={{ textAlign: "center", marginTop: "10px", fontSize: "14px" }}>
//                     Already have an account?{" "}
//                     <span
//                         style={{ color: "#2563eb", cursor: "pointer" }}
//                         onClick={() => navigate("/login")}
//                     >
//                         Login
//                     </span>
//                 </p>
//             </form>
//         </div>
//     );
// }


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCustomer } from "../services/customerService";

export default function CreateAccount() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        password: "",
        address: "",
        aadharNumber: "",
        dateOfBirth: "",
        gender: "",
        maritalStatus: "",
        fatherName: "",
        occupation: "",
        nationality: "",
        accountType: "",
        amount: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await createCustomer(form); // Call backend API
            console.log("API Response:", response);
            alert("Account created successfully!");
            navigate("/login");
        } catch (err) {
            console.error(err);
            setError("Failed to create account. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const containerStyle = {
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
        color: "rgba(0,0,0,0.05)",
        whiteSpace: "nowrap",
        userSelect: "none",
        pointerEvents: "none",
        zIndex: 1,
    };

    const formStyle = {
        background: "#fff",
        padding: "30px 40px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        width: "400px",
        zIndex: 2,
        overflowY: "auto",
        maxHeight: "90vh",
    };

    const inputStyle = {
        width: "100%",
        padding: "10px",
        margin: "8px 0",
        borderRadius: "5px",
        border: "1px solid #ccc",
        fontSize: "14px",
    };

    const buttonStyle = {
        width: "100%",
        padding: "10px",
        backgroundColor: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        fontSize: "16px",
        marginTop: "10px",
    };

    const titleStyle = {
        textAlign: "center",
        marginBottom: "15px",
        color: "#2563eb",
    };

    return (
        <div style={containerStyle}>
            <div style={watermark}>Prime National Bank</div>

            <form style={formStyle} onSubmit={handleSubmit}>
                <h2 style={titleStyle}>Create Account</h2>

                {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

                {/* Basic Info */}
                <input style={inputStyle} type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
                <input style={inputStyle} type="tel" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
                <input style={inputStyle} type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
                <input style={inputStyle} type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
                <textarea style={{ ...inputStyle, height: "70px" }} name="address" placeholder="Address" value={form.address} onChange={handleChange} />

                {/* New Fields */}
                <input style={inputStyle} type="text" name="aadharNumber" placeholder="Aadhar Number" value={form.aadharNumber} onChange={handleChange} required />
                <input style={inputStyle} type="date" name="dateOfBirth" placeholder="Date of Birth" value={form.dateOfBirth} onChange={handleChange} required />
                <select
                    style={inputStyle}
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                </select>
                <select
                    style={inputStyle}
                    name="maritalStatus"
                    value={form.maritalStatus}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Marital Status</option>
                    <option value="Married">Married</option>
                    <option value="Unmarried">Unmarried</option>
                </select>
                <input style={inputStyle} type="text" name="fatherName" placeholder="Father's Name" value={form.fatherName} onChange={handleChange} />
                <input style={inputStyle} type="text" name="occupation" placeholder="Occupation" value={form.occupation} onChange={handleChange} />
                <input style={inputStyle} type="text" name="nationality" placeholder="Nationality" value={form.nationality} onChange={handleChange} />
                <select
                    style={inputStyle}
                    name="accountType"
                    value={form.accountType}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Account Type</option>
                    <option value="Savings">Savings</option>
                    <option value="Current">Current</option>
                </select>
                <input style={inputStyle} type="number" name="amount" placeholder="Initial Deposit Amount" value={form.amount} onChange={handleChange} />

                <button type="submit" style={buttonStyle} disabled={loading}>
                    {loading ? "Creating Account..." : "Create Account"}
                </button>

                <p style={{ textAlign: "center", marginTop: "10px", fontSize: "14px" }}>
                    Already have an account?{" "}
                    <span style={{ color: "#2563eb", cursor: "pointer" }} onClick={() => navigate("/login")}>
                        Login
                    </span>
                </p>
            </form>
        </div>
    );
}
