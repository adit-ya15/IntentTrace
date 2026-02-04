export default function LatencyChartCard(){
    return (
        <div className="card">
            <h3>Performance Overview</h3>
            <p className="warning">⚠️ Slow API responses detected</p>

            <ul>
                <li>/api/orders — 1420 ms</li>
                <li>/api/payments — 1180 ms</li>
                <li>/api/users — 980 ms</li>
            </ul>
        </div>
    )
}