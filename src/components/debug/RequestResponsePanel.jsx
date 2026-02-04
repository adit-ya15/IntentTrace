export default function RequestResponseCard() {
    return (
        <div className="card">
            <h3>Request / Response</h3>
            <pre>
                {`POST /login
                Status: 401
                Message: Unauthorized`}
            </pre>
        </div>
    );
}
