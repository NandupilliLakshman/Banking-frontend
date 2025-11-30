export default function Card({ title, value }) {
    return (
        <div style={{
            padding: "20px",
            margin: "10px 0",
            border: "1px solid #ccc",
            borderRadius: "8px",
            backgroundColor: "#f8f9fa",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
        }}>
            <h3>{title}</h3>
            <p style={{ fontSize: "1.5rem", marginTop: "10px" }}>{value}</p>
        </div>
    );
}
