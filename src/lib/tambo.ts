import type { TamboComponent } from "@tambo-ai/react";
import { z } from "zod";

import AuthFlowCard from "../components/debug/AuthFlowCard";
import EndpointListCard from "../components/debug/EndpointListCard";
import LatencyChartCard from "../components/debug/LatencyChartCard";
import RequestResponseCard from "../components/debug/RequestResponsePanel";
import ErrorInsightCard from "../components/debug/ErrorInsightCard";
import JWTDecoderCard from "../components/debug/JWTDecoderCard";
import CorsDebugCard from "../components/debug/CorsDebugCard";

export const components: TamboComponent[] = [
  {
    name: "AuthFlowCard",
    component: AuthFlowCard,
    description: `
Render FIRST when the issue explicitly involves authentication or authorization.
Use for login failures, token validation issues, expired tokens,
or HTTP 401 / 403 responses.
Do NOT render for CORS or browser-only issues.
`,
    propsSchema: z.object({}),
  },
  {
    name: "RequestResponseCard",
    component: RequestResponseCard,
    description: `
Render AFTER flow-level cards to show concrete evidence.
Use when debugging API requests, responses, status codes,
or request payload issues.
`,
    propsSchema: z.object({}),
  },
  {
    name: "LatencyChartCard",
    component: LatencyChartCard,
    description: `
Render when the intent is related to performance problems,
slow APIs, latency, or response-time degradation.
`,
    propsSchema: z.object({}),
  },
  {
    name: "EndpointListCard",
    component: EndpointListCard,
    description: `
Render alongside performance diagnostics to list
affected endpoints and their response times.
`,
    propsSchema: z.object({}),
  },
  {
    name: "ErrorInsightCard",
    component: ErrorInsightCard,
    description: `
Render LAST to summarize possible root causes
after evidence has been shown.
Never render alone. Never render before evidence cards.
`,
    propsSchema: z.object({}),
  },
  {
    name: "JWTDecoderCard",
    component: JWTDecoderCard,
    description: `
Render ONLY when the intent clearly involves JWT tokens,
token expiration, or authorization headers.
This is a deep, secondary debugging tool.
Never render by default.
`,
    propsSchema: z.object({}),
  },
  {
    name: "CorsDebugCard",
    component: CorsDebugCard,
    description: `
Render when the issue involves CORS errors,
browser-only failures, or requests that work in Postman
but fail in browsers.
Do NOT treat this as an authentication issue.
`,
    propsSchema: z.object({}),
  },
];

