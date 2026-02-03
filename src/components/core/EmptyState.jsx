export default function EmptyState() {
    return (
        <div className="empty-state">
            <p className="examples-title">Examples you can try:</p>
            <ul>
                <li>Login API returns 401 in production</li>
                <li>Which APIs are slow?</li>
                <li>CORS error in browser but works in Postman</li>
            </ul>
        </div>
    );
}
