export default function RequestResponseCard() {
    console.log("RequestResponseCard: Rendering...");
    return (
        <div className="card" style={{ border: "2px solid blue", minHeight: "100px", background: "#333" }}>
            <h3 style={{ color: "white" }}>Request / Response (DEBUG)</h3>
            <pre style={{ color: "white" }}>
                {`POST /login
Status: 401
Message: Unauthorized`}
            </pre>
        </div>
    );
}
