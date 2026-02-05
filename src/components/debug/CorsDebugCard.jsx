export default function CorsDebugCard() {
    return (
        <div className="card">
            <h3>CORS Debug Checklist</h3>
            <ul style={{ marginTop: "10px", lineHeight: "1.6" }}>
                <li>Missing <code>Access-Control-Allow-Origin</code> header</li>
                <li>Preflight <code>OPTIONS</code> request failing</li>
                <li>Credentials mode mismatch (<code>withCredentials</code>)</li>
                <li>Proxy or gateway stripping CORS headers</li>
                <li>Browser-only headers blocked by policy</li>
            </ul>
        </div>
    );
}
