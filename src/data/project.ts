import YAML from 'yaml';
import raw from './project.yaml?raw';

export type Decision = { id: string; title: string; zones: string[]; status: string; intent: string; details: string; open: string; material?: string; swatch?: string; image?: string; links?: {label: string; url: string}[] };
export type Phase = { id: string; title: string; start: number; end: number; status: string; progress?: number };
export type Area = { id: string; title: string; color: string; summary: string; phases: Phase[]; prerequisites: string; decisions: Decision[] };
export const project = YAML.parse(raw) as { version: string; revision: string; title: string; areas: Area[] };
export const decisions = project.areas.flatMap(area => area.decisions.map(decision => ({ ...decision, area })));
export const zones = [...new Set(decisions.flatMap(d => d.zones))].sort((a,b)=>a.localeCompare(b,'it'));
export const base = import.meta.env.BASE_URL.replace(/\/$/,'');
export const url = (path = '') => base + '/' + path.replace(/^\//,'');
export const statusClass = (status: string) => ({'Indirizzo condiviso':'shared','Da validare':'review','Da decidere':'open','Approvato':'approved','Superato':'obsolete'}[status] || 'open');
