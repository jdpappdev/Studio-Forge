import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import { searchGuidance } from "../../knowledge/search.mjs";

const server = new McpServer({ name: "studio-forge", version: "0.1.0" });

server.registerTool(
  "search_design_guidance",
  {
    description:
      "Search Studio Forge's curated, source-attributed guidance for frontend design, UI/UX, accessibility, motion, React implementation, and review.",
    inputSchema: z.object({
      query: z.string().min(1).max(240),
      domain: z
        .enum([
          "design",
          "ui-ux",
          "design-system",
          "motion",
          "accessibility",
          "responsive-design",
          "react",
          "review",
          "implementation",
        ])
        .optional(),
      limit: z.number().int().min(1).max(10).default(5),
    }),
  },
  async ({ query, domain, limit }) => {
    const matches = searchGuidance({ query, domain, limit });

    const text = matches.length
      ? matches
          .map(
            (item) =>
              `## ${item.title}\nDomain: ${item.domain}\n${item.text}\nSources: ${item.sources.join(", ")}`,
          )
          .join("\n\n")
      : "No matching guidance found. Try a broader query or omit the domain filter.";

    return { content: [{ type: "text", text }] };
  },
);

server.registerTool(
  "get_design_workflow",
  {
    description:
      "Return a concise Studio Forge workflow for designing, implementing, reviewing, or animating a user interface.",
    inputSchema: z.object({
      task: z.enum(["design", "implement", "review", "motion"]),
    }),
  },
  async ({ task }) => {
    const workflows = {
      design: [
        "Identify the audience, product domain, user goal, available content, and constraints. For a conversion-focused landing page, clarify the offer, primary action, and proof that addresses real objections.",
        "Read the project's DESIGN.md or equivalent, then inspect the implemented tokens and components. For redesigns, inventory the content and interactions that need to survive.",
        "Choose a visual direction and record substantial choices in the existing design guide. For a new direction without a guide, create a DESIGN.md with shared tokens, component states, motion rules, and rationale. Give page exceptions a scope and reason.",
        "Define hierarchy, tokens, composition, content structure, key states, and imagery before implementation; build the key view first when it will set the direction.",
        "Render and review the affected task path at supported desktop and narrow widths when a browser is available. Treat lint or taste scores as signals, not proof.",
      ],
      implement: [
        "Inspect the current stack, project DESIGN.md or equivalent, and existing component primitives. Use the relevant design tokens and check how they are implemented.",
        "Inventory behavior that must survive, then build semantic, accessible controls that preserve it.",
        "Keep responsive wrapping, focus, error, success, empty, loading, disabled, and reduced-motion states in scope.",
        "Verify the affected interaction paths and narrow layouts in the rendered interface when possible.",
      ],
      review: [
        "Review purpose and hierarchy first, then task flow, accessibility, responsive behavior, and performance.",
        "Reserve blockers for confirmed task, accessibility, or supported-layout failures; rank polish by concrete user impact.",
        "For redesigns, compare the result against existing copy, routes, links, fields, handlers, and state.",
        "Cite concrete files and lines or rendered screen states.",
        "Separate observed defects from items that need browser verification.",
        "Keep the report focused on the highest-impact corrections.",
      ],
      motion: [
        "Decide whether motion is useful and name its purpose before choosing an effect.",
        "Specify the trigger, sequence, duration, easing, final state, and interaction frequency.",
        "Use the simplest existing tool and keep interruption behavior correct.",
        "Ship reduced-motion and keyboard/touch behavior with the same change; inspect at relevant widths when a browser is available.",
      ],
    };
    return {
      content: [{ type: "text", text: workflows[task].map((step, i) => `${i + 1}. ${step}`).join("\n") }],
    };
  },
);

await server.connect(new StdioServerTransport());
