export interface Tool {
  slug: string;
  /** Catalog slug of the app the tool leads to. */
  app: string;
  /** Campaign channel on the tracked /go/<app> link. */
  ct: string;
  name: string;
  short: string;
  title: string;
  description: string;
  summary: string;
  og: string;
  applicationCategory: string;
}
export const TOOLS_PATH: string;
export const tools: Tool[];
export function toolPath(slug: string): string;
export function findTool(slug: string): Tool | undefined;
export function toolJsonLd(tool: Tool): Record<string, unknown>;
export function toolsIndexJsonLd(): Record<string, unknown>;
