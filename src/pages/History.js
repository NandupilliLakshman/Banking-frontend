


import { useEffect, useState } from "react";
import TransactionTable from "../components/TransactionTable";
import { getAllTransactions } from "../services/transactionService";

export default function History() {

    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        loadTransactions();
    }, []);

    const loadTransactions = async () => {
        try {
            const res = await getAllTransactions();
            setTransactions(res.data);
        } catch (err) {
            console.error("Failed to fetch transactions", err);
        }
    };

    return (
        <div style={{ maxWidth: "90%", margin: "40px auto" }}>
            <h2 style={{ textAlign: "center" }}>Transaction History</h2>

            <TransactionTable transactions={transactions} />
        </div>
    );
}
