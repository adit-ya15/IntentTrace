export default function DynamicCanvas({ prompt }) {
    return (
        <div className="canvas">
            <div className="card">
                <h3>Detected Intent</h3>
                <p>{prompt}</p>
            </div>

            <div className="card">
                <h3>Auth Flow</h3>
                <p>Login → Token → Protected API</p>
                <p className="error">❌ Token expired</p>
            </div>

            <div className="card">
                <h3>Request / Response</h3>
                <pre>
                    {`POST /login
                    Status: 401
                    Message: Unauthorized`}
                </pre>
            </div>
        </div>
    )
}