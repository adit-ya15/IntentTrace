export default function EndointListCard() {
    return (
        <div className="card">
            <h3>Affected Endpoints</h3>

            <pre>
                {`GET  /api/orders    1420ms
                POST /api/payments  1180ms
                GET  /api/users      980ms`}
            </pre>
        </div>
    )
} 