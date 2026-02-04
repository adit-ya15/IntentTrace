import AuthFlowCard from "../debug/AuthFlowCard"
import EndointListCard from "../debug/EndpointListCard"
import LatencyChartCard from "../debug/LatencyChartCard"
import RequestResponseCard from "../debug/RequestResponsePanel"

export default function DynamicCanvas({ prompt }) {
    const text = prompt.toLowerCase();

    const isPerformanceIntent = 
                text.includes("slow") || 
                text.includes("latency") ||
                text.includes("performance");

    const isAuthIntent = 
                    text.includes("401") ||
                    text.includes("login") ||
                    text.includes("auth") ||
                    text.includes("token");
    return (
        <div className="canvas">
            
            {isAuthIntent && (
                <>
                    <AuthFlowCard />
                    <RequestResponseCard />
                </>
            )}

            {isPerformanceIntent && (
                <>
                    <LatencyChartCard />
                    <EndointListCard />
                </>
            )}
        </div>
    )
}