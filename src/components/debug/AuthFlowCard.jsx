export default function AuthFlowCard() {
    return (
        <div className="card">
            <h3>Authentication Flow</h3>
            <p>Login → Token → Protected API</p>
            <p className="error">❌ Token expired</p>
        </div>
    );
}
