import type { TamboComponent } from "@tambo-ai/react";
import { z } from "zod";
import ErrorInsightCard from "../components/debug/ErrorInsightCard";

export const components: TamboComponent[] = [
  {
    name: "ErrorInsightCard",
    description: `
      Use this component when the user is facing an authentication-related failure,
      such as a 401 Unauthorized error, login issues, or token problems.
      This component explains possible root causes of the failure.
    `,
    component: ErrorInsightCard,
    propsSchema: z.object({}), 
];
