import { llmsTxt } from "@/lib/business";

// llms.txt (https://llmstxt.org): a plain-text summary of the business for AI
// assistants and agents. Built once at deploy time from src/lib/business.ts.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
