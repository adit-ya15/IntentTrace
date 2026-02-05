export default function JWTDecoderCard() {
    return (
        <div className="card">
            <h3>JWT Token Inspector</h3>
            <div className="token-section">
                <h4>Header</h4>
                <pre>{`{
  "alg": "HS256",
  "typ": "JWT"
}`}</pre>
            </div>
            <div className="token-section">
                <h4>Payload</h4>
                <pre>{`{
  "sub": "1234567890",
  "name": "John Doe",
  "iat": 1516239022,
  "exp": 1516239022
}`}</pre>
            </div>
            <p className="error">❌ Token Expired directly</p>
            <p className="muted" style={{ marginTop: "12px" }}>
                Fix: Refresh the token or increase expiration time on the auth server.
            </p>
        </div>
    );
}
