export default function TransactionTable({ transactions }) {
    return (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
                <tr style={{ backgroundColor: "#91dff9ff" }}>
                    <th style={thStyle}>Account Number</th>
                    <th style={thStyle}>Amount</th>
                    <th style={thStyle}>Type</th>
                    <th style={thStyle}>Date & Time</th>
                    <th style={thStyle}>Description</th>
                </tr>
            </thead>

            <tbody>
                {transactions.map((t) => (
                    <tr key={t.id} style={{ backgroundColor: "#cee8f1ff" }}>
                        <td style={tdStyle}>{t.accountNumber}</td>
                        <td style={tdStyle}>₹{t.amount}</td>
                        <td style={tdStyle}>{t.type}</td>
                        <td style={tdStyle}>
                            {new Date(t.dateTime).toLocaleString()}
                        </td>
                        <td style={tdStyle}>{t.discription}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

const thStyle = {
    border: "1px solid #ccc",
    padding: "8px",
    textAlign: "left",
    fontWeight: "bold",
};

const tdStyle = {
    border: "1px solid #ccc",
    padding: "8px",
};

