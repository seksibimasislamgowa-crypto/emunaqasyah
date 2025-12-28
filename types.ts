
export enum Subject {
  IQRA = "IQRA TADARRUS",
  AYAT_PILIHAN = "AYAT AYAT PILIHAN",
  BACAAN_SHOLAT = "BACAAN SHOLAT",
  SURAH_PENDEK = "SURAH SURAH PENDEK",
  DOA_HARIAN = "DOA DOA HARIAN",
  DINUL_ISLAM = "DINUL ISLAM",
  KHAT = "KHAT"
}

export interface Examiner {
  id: string;
  name: string;
  subject: Subject;
  group: "A" | "B";
}

export interface Student {
  id: string;
  name: string;
  tpqOrigin: string;
  registrationNumber: string;
}

export interface Grade {
  studentId: string;
  subject: Subject;
  score: number;
  examinerId: string;
  notes?: string;
  timestamp: number;
}

export interface MunaqasyahState {
  students: Student[];
  examiners: Examiner[];
  grades: Grade[];
}
