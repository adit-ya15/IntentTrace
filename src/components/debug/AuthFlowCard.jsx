export default function AuthFlowCard() {
    console.log("AuthFlowCard: Rendering...");
    return (
        <div className="card" style={{ border: "2px solid red", minHeight: "100px", padding: "20px", background: "#333" }}>
            <h3 style={{ color: "white" }}>Authentication Flow (DEBUG)</h3>
            <p style={{ color: "white" }}>Login → Token → Protected API</p>
            <p className="error">❌ Token expired</p>
        </div>
    );
}
