import { Link } from "react-router-dom";

export default function Navbar() {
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

    const navStyle = {
        position: "fixed",
        top: 0,
        left: 10,
        right: 10,
        zIndex: 1000,
        // background: "linear-gradient(to bottom, #1aa2a2ff 0%, #3dc8c8ff 50%, #63e0e0ff 100%)",
        background: "linear-gradient(135deg, rgb(7 118 242), rgb(233 77 66))",

        //background: "linear-gradient(135deg, #0b3d91 0%, #1e90ff 50%, #87cefa 100%)",
        color: "white",
        padding: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    };
    const navbarHeight = 130;

    const linkStyle = {
        color: "white",
        margin: "0 10px",
        textDecoration: "none",
        fontWeight: "500",
        fontSize: "1.2rem"
    };

    return (
        <>
            <nav style={navStyle}>
                <div style={watermark}>Prime National Bank</div>
                <div style={{ textAlign: "center", marginBottom: "30px" }}>
                    <h1 style={{ margin: 0, fontSize: "2.4rem", fontWeight: 800 }}>
                        🏦 Prime National Bank
                    </h1>
                    <h3 style={{ margin: 0, marginTop: "6px", fontSize: "1.25rem", fontWeight: 500, opacity: 0.9 }}>
                        Smart | Secure | Seamless Banking
                    </h3>
                </div>
                <div>
                    <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
                    <Link to="/banking" style={linkStyle}>Banking</Link>
                    <Link to="/history" style={linkStyle}>History</Link>
                    <Link to="/profile" style={linkStyle}>Profile</Link>
                </div>
            </nav>
            <div style={{ height: `${navbarHeight}px` }}></div>
        </>
    );
}


