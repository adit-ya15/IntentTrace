import type { TamboComponent } from "@tambo-ai/react";
import { z } from "zod";

import AuthFlowCard from "../components/debug/AuthFlowCard";
import EndpointListCard from "../components/debug/EndpointListCard";
import LatencyChartCard from "../components/debug/LatencyChartCard";
import RequestResponseCard from "../components/debug/RequestResponsePanel";
import ErrorInsightCard from "../components/debug/ErrorInsightCard";
import JWTDecoderCard from "../components/debug/JWTDecoderCard";

export const components: TamboComponent[] = [
  {
    name: "AuthFlowCard",
    component: AuthFlowCard,
    description:
      "Visualize authentication flow and failures. Render when intent includes: Authentication failures, Authorization issues, 401 errors, Login problems.",
    propsSchema: z.object({}),
  },
  {
    name: "RequestResponseCard",
    component: RequestResponseCard,
    description:
      "Display HTTP request and response details. Render when: Any API error is present, Authentication fails, Request debugging is needed.",
    propsSchema: z.object({}),
  },
  {
    name: "LatencyChartCard",
    component: LatencyChartCard,
    description:
      "Show API performance and latency issues. Render when intent includes: Slow APIs, Performance degradation, Latency issues.",
    propsSchema: z.object({}),
  },
  {
    name: "EndpointListCard",
    component: EndpointListCard,
    description:
      "List affected endpoints and response times. Render when: Performance debugging is required, Identifying slow APIs is needed.",
    propsSchema: z.object({}),
  },
  {
    name: "ErrorInsightCard",
    component: ErrorInsightCard,
    description:
      "Explain possible root causes of an issue. Render ONLY when: An error context exists, Authentication or request failures occur.",
    propsSchema: z.object({}),
  },
  {
    name: "JWTDecoderCard",
    component: JWTDecoderCard,
    description:
      "Deep inspection of JWT tokens. Render ONLY when intent includes: Token expiration, JWT issues, Authorization header problems. Never render by default.",
    propsSchema: z.object({}),
  },
];
