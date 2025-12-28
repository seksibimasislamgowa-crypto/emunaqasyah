
import { Subject, Examiner } from './types';

export const INITIAL_EXAMINERS: Examiner[] = [
  { id: '1', name: 'A', subject: Subject.IQRA, group: 'A' },
  { id: '2', name: 'D', subject: Subject.AYAT_PILIHAN, group: 'A' },
  { id: '3', name: 'F', subject: Subject.BACAAN_SHOLAT, group: 'A' },
  { id: '4', name: 'G', subject: Subject.SURAH_PENDEK, group: 'A' },
  { id: '5', name: 'H', subject: Subject.DOA_HARIAN, group: 'A' },
  { id: '6', name: 'K', subject: Subject.DINUL_ISLAM, group: 'A' },
  { id: '7', name: 'Y', subject: Subject.KHAT, group: 'A' },
  { id: '8', name: 'Q', subject: Subject.IQRA, group: 'B' },
  { id: '9', name: 'E', subject: Subject.AYAT_PILIHAN, group: 'B' },
  { id: '10', name: 'R', subject: Subject.BACAAN_SHOLAT, group: 'B' },
  { id: '11', name: 'T', subject: Subject.SURAH_PENDEK, group: 'B' },
  // Fix: Removed duplicate name property 'Y_B' to resolve object literal property name collision
  { id: '12', name: 'Y', subject: Subject.DOA_HARIAN, group: 'B' }, // Name Y appears twice in different groups
  { id: '13', name: 'U', subject: Subject.DINUL_ISLAM, group: 'B' },
  { id: '14', name: 'I', subject: Subject.KHAT, group: 'B' },
];

export const APP_THEME = {
  primary: 'emerald-600',
  secondary: 'emerald-100',
  accent: 'amber-500',
};
