"use client";

import { useEffect } from "react";

type Plan = Record<string, unknown>;
type PageContext = {
  registerTool: (tool: {
    name: string;
    description: string;
    inputSchema: { type: "object"; properties: object; additionalProperties: false };
    annotations: { readOnlyHint: true };
    execute: () => Promise<Plan>;
  }, options: { signal: AbortSignal }) => void | Promise<void>;
};

// Optional WebMCP enhancement. Only the public service details are passed in.
// No form access, credentials, requests or submissions.
export default function RestaurantPlanTool({ plan }: { plan: Plan }) {
  useEffect(() => {
    const context = (document as Document & { modelContext?: PageContext }).modelContext;
    if (typeof context?.registerTool !== "function") return;

    const lifetime = new AbortController();
    async function install(target: PageContext) {
      try {
        await target.registerTool({
          name: "get_fina_calle_restaurant_plan",
          description: "Read the public Fina Calle restaurant plan, starting price per location, exclusions, examples and written inquiry link. No quote is submitted.",
          inputSchema: { type: "object", properties: {}, additionalProperties: false },
          annotations: { readOnlyHint: true },
          execute: async () => plan,
        }, { signal: lifetime.signal });
      } catch {
        // A browser or policy may refuse registration. The HTML remains usable.
      }
    }
    void install(context);
    return () => lifetime.abort();
  }, [plan]);

  return null;
}
