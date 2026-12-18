export interface ChecklistItem {
  id: string;
  text: string;
  detail: string;
  when?: 'multiShow' | 'xlights' | 'multiCar';
}
export interface ChecklistSection {
  id: string;
  title: string;
  when?: 'multiShow' | 'xlights' | 'multiCar';
  items: ChecklistItem[];
}
export interface Fix {
  id: string;
  symptom: string;
  steps: string[];
  source: string;
}
export const MODELS: { id: string; name: string; note: string }[];
export const SECTIONS: ChecklistSection[];
export const FIXES: Fix[];
