export default function ErrorInsightCard() {
    return (
        <div className="card">
            <h3>Possible Causes</h3>

            <ul>
                <li>Authentication token may be expired</li>
                <li>Authorization header is missing or malformed</li>
                <li>Environment variables differ between local and production</li>
            </ul>
        </div>
    );
}
