export interface Rgb {
  r: number;
  g: number;
  b: number;
}
export type ParseResult = { ok: true; color: Rgb; clipped: boolean } | { ok: false; error: string };
export interface WcagLevel {
  id: string;
  label: string;
  min: number;
}
export function parseColor(input: string): ParseResult;
export function toHex(color: Rgb): string;
export function toRgbString(color: Rgb): string;
export function toOklch(color: Rgb): { L: number; C: number; H: number };
export function toOklchString(color: Rgb): string;
export function relativeLuminance(color: Rgb): number;
export function wcagRatio(a: Rgb, b: Rgb): number;
export const WCAG_LEVELS: WcagLevel[];
export function wcagResults(ratio: number): (WcagLevel & { pass: boolean })[];
export function formatRatio(ratio: number): string;
export function apcaLc(text: Rgb, background: Rgb): number;
export const APCA_GUIDE: { min: number; label: string }[];
export function apcaGuide(lc: number): { min: number; label: string } | null;
