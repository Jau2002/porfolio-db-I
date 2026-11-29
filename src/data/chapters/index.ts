import type { Chapter } from '../types';
import { cap0 } from './cap0';
import { cap1 } from './cap1';
import { cap2 } from './cap2';
import { cap3 } from './cap3';
import { cap4 } from './cap4';
import { cap5 } from './cap5';
import { cap6 } from './cap6';
import { cap7 } from './cap7';
import { cap8 } from './cap8';
import { cap9 } from './cap9';

/** Los 10 capítulos en orden de lectura (Bloques I, II y III). */
export const CHAPTERS: Chapter[] = [cap0, cap1, cap2, cap3, cap4, cap5, cap6, cap7, cap8, cap9];

export const byNumber = (n: number): Chapter | undefined => CHAPTERS.find((c) => c.n === n);

export function neighbours(n: number): { prev?: Chapter; next?: Chapter } {
  const i = CHAPTERS.findIndex((c) => c.n === n);
  if (i < 0) return {};
  return { prev: CHAPTERS[i - 1], next: CHAPTERS[i + 1] };
}
