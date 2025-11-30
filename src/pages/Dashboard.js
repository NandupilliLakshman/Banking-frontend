
import React, { useEffect, useState } from "react";
import { getDashboardData } from "../services/customerService";

export default function Dashboard() {
    const [dashboard, setDashboard] = useState({
        transactions: [],
        creditCards: [],
        debitCards: [],
        loans: [],
        discounts: [],
        coupons: [],
        interestRates: [],
        goldLoans: []
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const gridStyle = {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "0px",
    };

    const boxStyle = {
        background: "#ebf1fb",
        padding: "14px 18px",
        borderRadius: "0px",
        //boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
    };
    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const data = await getDashboardData();
                setDashboard({
                    name: data.name,
                    accountNumber: data.accountNumber,
                    amount: data.amount,
                    accountType: data.accountType,
                    createdOn: data.createdOn,
                });
            } catch (err) {
                setError(err.message || "Failed to load dashboard");
            } finally {
                setLoading(false);
            }
        };
        fetchDashboard();
    }, []);

    if (loading) return <h3>Loading dashboard...</h3>;
    if (error) return <h3 style={{ color: "red" }}>{error}</h3>;

    return (
        <div style={{ maxWidth: "90%", margin: "40px auto" }}>
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "linear-gradient(135deg, rgb(10, 231, 168), rgb(251, 253, 244))",
                    padding: "32px",
                    borderRadius: "26px",
                    color: "white",
                    marginBottom: "35px",
                    boxShadow: "0 10px 28px rgba(0,0,0,0.12)",
                }}
            >
                <div>
                    <h1 style={{ margin: "0 0 8px 0", fontSize: "2rem" }}>Welcome to your financial space -- PN Bank Dashboard</h1>
                    <ul style={{ margin: 0, paddingLeft: "20px", lineHeight: "1.7em", opacity: 0.95, fontSize: "1.2rem" }}>
                        <li>Instant transfers & digital services.</li>
                        <li>Exclusive rewards & cashback offers.</li>
                        <li>Personalized banking experience.</li>
                        <li>Trusted by millions across India.</li>
                    </ul>
                </div>

                <img
                    src="/images/handshake.jpeg"
                    alt="Handshake"
                    style={{ width: "160px", borderRadius: "40px" }}
                />
            </div>

            <div
                style={{
                    background: "linear-gradient(135deg, rgb(10, 231, 168), rgb(251, 253, 244))",
                    padding: "28px",
                    borderRadius: "22px",
                    color: "white",
                    marginBottom: "30px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    boxShadow: "0 8px 22px rgba(0,0,0,0.15)",
                }}
            >
                <div>
                    <h2 style={{ margin: "0 0 8px 0" }}>Account Holder: {dashboard.name}</h2>
                    <h3 style={{ margin: "4px 0" }}>Account No: {dashboard.accountNumber}</h3>
                    <h3 style={{ margin: "4px 0" }}>Balance: ₹{dashboard.amount}</h3>
                    <h3 style={{ margin: "4px 0" }}>Type: {dashboard.accountType}</h3>
                </div>

                <img
                    src="/images/arrowimg.png"
                    alt="card"
                    style={{ width: "120px" }}
                />
            </div>

            <div
                style={{
                    background: "linear-gradient(rgb(113, 240, 186) 0%, rgb(61, 200, 200) 50%, rgb(240, 124, 150) 100%)",
                    padding: "24px",
                    borderRadius: "20px",
                    boxShadow: "0 8px 22px rgba(0,0,0,0.06)",
                    marginBottom: "30px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <div>
                    <h2 style={{ margin: 0 }}>🔥 60% Cashback Offer</h2>
                    <p style={{ margin: "10px 0", color: "#666" }}>
                        Activate today and earn rewards on every transaction.
                    </p>
                    <button
                        style={{
                            background: "linear-gradient(135deg,#4b64d1,#6bc7ff)",
                            border: "none",
                            padding: "12px 28px",
                            borderRadius: "30px",
                            color: "white",
                            fontWeight: "600",
                            cursor: "pointer",
                            boxShadow: "0 6px 14px rgba(0,0,0,0.15)",
                        }}
                    >
                        Activate Now
                    </button>
                </div>
                <img
                    src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
                    alt="user"
                    style={{ width: "120px" }}
                />
            </div>
            <div style={{ flex: 1, borderRadius: "18px", background: "linear-gradient(135deg, rgb(8 ,241 ,219), rgb(143 ,243 ,147))", padding: "5px 20px 20px 20px", boxShadow: "0 6px 18px rgba(0,0,0,0.08)", marginBottom: "20px" }}>
                <h3 style={{ marginBottom: "16px" }}>💳 Credit Cards</h3>
                <div style={gridStyle}>
                    <div style={boxStyle}>
                        <strong>Prime Titanium Credit Card</strong>
                        <p>• Card Number: **** **** **** 5421</p>
                        <p>• Limit: ₹1,20,000</p>
                        <p>• Available: ₹78,500</p>
                        <p>• Rewards: 2x on Online Spends</p>
                    </div>

                    <div style={boxStyle}>
                        <strong>Prime Platinum Credit Card</strong>
                        <p>• Card Number: **** **** **** 8834</p>
                        <p>• Limit: ₹80,000</p>
                        <p>• Available: ₹26,200</p>
                        <p>• Rewards: Airport Lounge Access</p>
                    </div>

                    <div style={boxStyle}>
                        <strong>Prime Cashback Credit Card</strong>
                        <p>• Card Number: **** **** **** 1290</p>
                        <p>• Limit: ₹50,000</p>
                        <p>• Available: ₹12,800</p>
                        <p>• Rewards: 5% Cashback on Groceries</p>
                    </div>

                    <div style={boxStyle}>
                        <strong>Prime Corporate Credit Card</strong>
                        <p>• Card Number: **** **** **** 9981</p>
                        <p>• Limit: ₹2,00,000</p>
                        <p>• Available: ₹1,20,000</p>
                        <p>• Rewards: Office & Travel Benefits</p>
                    </div>
                </div>
            </div>

            <div style={{ flex: 1, borderRadius: "18px", background: "linear-gradient(135deg, rgb(8 ,241 ,219), rgb(143 ,243 ,147))", padding: "5px 20px 20px 20px", boxShadow: "0 6px 18px rgba(0,0,0,0.08)", marginBottom: "20px" }}>
                <h3 style={{ marginBottom: "16px" }}>🏦 Debit Cards</h3>
                <div style={gridStyle}>

                    <div style={boxStyle}>
                        <strong>Prime Titanium Debit Card</strong>
                        <p>• Card Number: **** **** **** 4412</p>
                        <p>• ATM Limit: ₹50,000</p>
                        <p>• POS Limit: ₹1,00,000</p>
                    </div>

                    <div style={boxStyle}>
                        <strong>Prime Classic Debit Card</strong>
                        <p>• Card Number: **** **** **** 7789</p>
                        <p>• ATM Limit: ₹25,000</p>
                        <p>• POS Limit: ₹40,000</p>
                    </div>
                </div>
            </div>
            <div style={{ flex: 1, borderRadius: "18px", background: "linear-gradient(135deg, rgb(8 ,241 ,219), rgb(143 ,243 ,147))", padding: "5px 20px 20px 20px", boxShadow: "0 6px 18px rgba(0,0,0,0.08)", marginBottom: "20px" }}>
                <h3 style={{ marginBottom: "16px" }}>📘 Loan</h3>
                <div style={gridStyle}>

                    <div style={boxStyle}>
                        <strong>Home Loan</strong>
                        <p>• Amount: ₹28,00,000</p>
                        <p>• EMI: ₹24,300/month</p>
                        <p>• Tenure Left: 12 Years</p>
                    </div>

                    <div style={boxStyle}>
                        <strong>Personal Loan</strong>
                        <p>• Amount: ₹2,50,000</p>
                        <p>• EMI: ₹7,420/month</p>
                        <p>• Tenure Left: 28 Months</p>
                    </div>
                </div>
            </div>
            <div style={{ flex: 1, borderRadius: "18px", background: "linear-gradient(135deg, rgb(8 ,241 ,219), rgb(143 ,243 ,147))", padding: "5px 20px 20px 20px", boxShadow: "0 6px 18px rgba(0,0,0,0.08)", marginBottom: "20px" }}>
                <h3 style={{ marginBottom: "16px" }}>🏅 Gold Loans</h3>
                <div style={gridStyle}>

                    <div style={boxStyle}>
                        <strong>Gold Loan – Scheme A</strong>
                        <p>• Amount: ₹1,20,000</p>
                        <p>• Rate: 7.2% p.a.</p>
                        <p>• Tenure: 12 Months</p>
                    </div>

                    <div style={boxStyle}>
                        <strong>Gold Loan – Scheme B</strong>
                        <p>• Amount: ₹80,000</p>
                        <p>• Rate: 6.5% p.a.</p>
                        <p>• Tenure: 6 Months</p>
                    </div>
                </div>
            </div>
            <div style={{ flex: 1, borderRadius: "18px", background: "linear-gradient(135deg, rgb(8 ,241 ,219), rgb(143 ,243 ,147))", padding: "5px 20px 20px 20px", boxShadow: "0 6px 18px rgba(0,0,0,0.08)", marginBottom: "20px" }}>
                <h3 style={{ marginBottom: "16px" }}>📊 Interest Rates</h3>
                <div style={gridStyle}>

                    <div style={boxStyle}>
                        <strong>Savings Account</strong>
                        <p>• 3.5% per annum</p>
                    </div>

                    <div style={boxStyle}>
                        <strong>Fixed Deposit (1–3 Years)</strong>
                        <p>• 6.8% per annum</p>
                    </div>
                </div>
            </div>
            <div style={{ flex: 1, borderRadius: "18px", background: "linear-gradient(135deg, rgb(8 ,241 ,219), rgb(143 ,243 ,147))", padding: "5px 20px 20px 20px", boxShadow: "0 6px 18px rgba(0,0,0,0.08)", marginBottom: "20px" }}>
                <h3 style={{ marginBottom: "16px" }}>💸 Discounts</h3>
                <div style={gridStyle}>

                    <div style={boxStyle}>
                        <strong>Amazon</strong>
                        <p>• 10% Discount on Credit Card Payments</p>
                    </div>

                    <div style={boxStyle}>
                        <strong>Zomato</strong>
                        <p>• Flat ₹125 off on Dining</p>
                    </div>
                </div>
            </div>
            <div style={{ flex: 1, borderRadius: "18px", background: "linear-gradient(135deg, rgb(8 ,241 ,219), rgb(143 ,243 ,147))", padding: "5px 20px 20px 20px", boxShadow: "0 6px 18px rgba(0,0,0,0.08)", marginBottom: "20px" }}>
                <h3 style={{ marginBottom: "16px" }}>🎟️ Coupons</h3>
                <div style={gridStyle}>

                    <div style={boxStyle}>
                        <strong>Flipkart Coupon</strong>
                        <p>• ₹200 OFF above ₹999</p>
                        <p>• Code: FK200BANK</p>
                    </div>

                    <div style={boxStyle}>
                        <strong>Myntra Coupon</strong>
                        <p>• 12% OFF on Fashion</p>
                        <p>• Code: MY12PNB</p>
                    </div>
                </div>
            </div>
        </div>
    );
}



