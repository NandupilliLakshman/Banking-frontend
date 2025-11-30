import React, { useState, useEffect } from "react";
import { getDashboardData } from "../services/customerService";

import {
    deposit,
    withdraw,
    transferSameBank,
    transferOtherBank,
} from "../services/transactionService";

export default function Banking() {

    // ------------ STATES ------------

    // Deposit
    const [depAccNo, setDepAccNo] = useState("");
    const [depAmount, setDepAmount] = useState("");

    // Withdraw
    const [withAccNo, setWithAccNo] = useState("");
    const [withAmount, setWithAmount] = useState("");

    // Same Bank Transfer
    const [sameFromAcc, setSameFromAcc] = useState("");
    const [sameToAcc, setSameToAcc] = useState("");
    const [sameRecipient, setSameRecipient] = useState("");
    const [sameAmount, setSameAmount] = useState("");

    // Other Bank Transfer
    const [otherFromAcc, setOtherFromAcc] = useState("");
    const [otherToAcc, setOtherToAcc] = useState("");
    const [otherBank, setOtherBank] = useState("");
    const [otherAmount, setOtherAmount] = useState("");

    const [message, setMessage] = useState("");

    const [dashboard, setDashboard] = useState({});

    // ------------ LOAD DASHBOARD ------------
    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const data = await getDashboardData();
                setDashboard(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchDashboard();
    }, []);

    // ------------ HANDLE API CALLS ------------

    const handleDeposit = async (e) => {
        e.preventDefault();
        try {
            const res = await deposit({
                accountNumber: depAccNo,
                amount: depAmount,
            });
            setMessage(res.data);
            setDepAccNo("");
            setDepAmount("");
        } catch {
            setMessage("Deposit Failed");
        }
    };

    const handleWithdraw = async (e) => {
        e.preventDefault();
        try {
            const res = await withdraw({
                accountNumber: withAccNo,
                amount: withAmount,
            });
            setMessage(res.data);
            setWithAccNo("");
            setWithAmount("");

        } catch {
            setMessage("Withdraw Failed");
        }
    };

    const handleTransferSame = async (e) => {
        e.preventDefault();
        try {
            const res = await transferSameBank({
                accountNumber: sameFromAcc,
                recipitentAccountNumber: sameToAcc,
                amount: sameAmount,
                recipitentName: sameRecipient,
            });
            setMessage(res.data);
            setSameFromAcc("");
            setSameToAcc("");
            setSameRecipient("");
            setSameAmount("");
        } catch {
            setMessage("Same Bank Transfer Failed");
        }
    };

    const handleTransferOther = async (e) => {
        e.preventDefault();
        try {
            const res = await transferOtherBank({
                accountNumber: otherFromAcc,
                recipitentAccountNumber: otherToAcc,
                amount: otherAmount,
                recipitentBankName: otherBank,
            });
            setMessage(res.data);
            setOtherFromAcc("");
            setOtherToAcc("");
            setOtherBank("");
            setOtherAmount("");
        } catch {
            setMessage("Other Bank Transfer Failed");
        }
    };

    // ------------ UI ------------

    return (
        <div style={containerStyle}>

            <h2 style={{ textAlign: "center" }}>Banking Operations</h2>

            {/* Account Summary */}
            <div style={summaryCard}>
                <h3>Name: {dashboard.name}</h3>
                <h3>Account No: {dashboard.accountNumber}</h3>
                <h3>Balance: ₹{dashboard.amount}</h3>
                <h3>Account Type: {dashboard.accountType}</h3>
            </div>

            <div style={gridStyle}>

                {/* Deposit */}
                <form style={cardStyle} onSubmit={handleDeposit}>
                    <h3>Deposit</h3>
                    <input
                        placeholder="Account Number"
                        value={depAccNo}
                        onChange={(e) => setDepAccNo(e.target.value)}
                        style={inputStyle}
                    />
                    <input
                        type="number"
                        placeholder="Amount"
                        value={depAmount}
                        onChange={(e) => setDepAmount(e.target.value)}
                        style={inputStyle}
                    />
                    <button style={btnStyle}>Deposit</button>
                </form>

                {/* Withdraw */}
                <form style={cardStyle} onSubmit={handleWithdraw}>
                    <h3>Withdraw</h3>
                    <input
                        placeholder="Account Number"
                        value={withAccNo}
                        onChange={(e) => setWithAccNo(e.target.value)}
                        style={inputStyle}
                    />
                    <input
                        type="number"
                        placeholder="Amount"
                        value={withAmount}
                        onChange={(e) => setWithAmount(e.target.value)}
                        style={inputStyle}
                    />
                    <button style={btnStyle}>Withdraw</button>
                </form>

                {/* Same Bank Transfer */}
                <form style={cardStyle} onSubmit={handleTransferSame}>
                    <h3>Same Bank Transfer</h3>

                    <input
                        placeholder="Your Account Number"
                        value={sameFromAcc}
                        onChange={(e) => setSameFromAcc(e.target.value)}
                        style={inputStyle}
                    />
                    <input
                        placeholder="Recipient Account Number"
                        value={sameToAcc}
                        onChange={(e) => setSameToAcc(e.target.value)}
                        style={inputStyle}
                    />
                    <input
                        placeholder="Recipient Name"
                        value={sameRecipient}
                        onChange={(e) => setSameRecipient(e.target.value)}
                        style={inputStyle}
                    />
                    <input
                        type="number"
                        placeholder="Amount"
                        value={sameAmount}
                        onChange={(e) => setSameAmount(e.target.value)}
                        style={inputStyle}
                    />
                    <button style={btnStyle}>Transfer</button>
                </form>

                {/* Other Bank Transfer */}
                <form style={cardStyle} onSubmit={handleTransferOther}>
                    <h3>Other Bank Transfer</h3>

                    <input
                        placeholder="Your Account Number"
                        value={otherFromAcc}
                        onChange={(e) => setOtherFromAcc(e.target.value)}
                        style={inputStyle}
                    />
                    <input
                        placeholder="Recipient Account Number"
                        value={otherToAcc}
                        onChange={(e) => setOtherToAcc(e.target.value)}
                        style={inputStyle}
                    />
                    <input
                        placeholder="Other Bank Name"
                        value={otherBank}
                        onChange={(e) => setOtherBank(e.target.value)}
                        style={inputStyle}
                    />
                    <input
                        type="number"
                        placeholder="Amount"
                        value={otherAmount}
                        onChange={(e) => setOtherAmount(e.target.value)}
                        style={inputStyle}
                    />
                    <button style={btnStyle}>Transfer</button>
                </form>

            </div>

            {message && (
                <p style={{ textAlign: "center", color: "green", marginTop: "20px" }}>
                    {message}
                </p>
            )}
        </div>
    );
}

// ---------- Styles ----------

const containerStyle = {
    maxWidth: "90%",
    margin: "40px auto",
};

const gridStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
};

const summaryCard = {
    background: "linear-gradient(135deg,  #9168f7,#6fb1fc)",
    //background: "linear-gradient(135deg, rgb(10, 231, 168), rgb(251, 253, 244))",
    color: "white",
    borderRadius: "15px",
    padding: "20px",
    marginBottom: "25px",
};

const cardStyle = {
    background: "#ebf1fb",
    padding: "20px",
    borderRadius: "10px",
    border: "1px solid #ccc",
};

const inputStyle = {
    width: "95%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "1px solid #999",
};

const btnStyle = {
    background: "#4073eaff",
    color: "white",
    padding: "10px",
    width: "100%",
    borderRadius: "6px",
    cursor: "pointer",
};
