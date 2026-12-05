export type GradeBand = {
  grade: string
  minMark: number
  point: number
}

export type Subject = {
  name: string
  group: string
  compulsory?: boolean
  papers?: { name: string; maxMark: number; weightPercent?: number }[]
}

export const defaultGrades: GradeBand[] = [
  { grade: "A+", minMark: 90, point: 0 },
  { grade: "A", minMark: 80, point: 1 },
  { grade: "A-", minMark: 75, point: 2 },
  { grade: "B+", minMark: 70, point: 3 },
  { grade: "B", minMark: 65, point: 4 },
  { grade: "C+", minMark: 60, point: 5 },
  { grade: "C", minMark: 50, point: 6 },
  { grade: "D", minMark: 45, point: 7 },
  { grade: "E", minMark: 40, point: 8 },
  { grade: "G", minMark: 0, point: 9 },
]

export const subjects: Subject[] = [
  { name: "Bahasa Melayu", group: "Teras", compulsory: true, papers: [{ name: "K1", maxMark: 100 }, { name: "K2", maxMark: 100 }, { name: "K3", maxMark: 70 }, { name: "K4", maxMark: 30 }] },
  { name: "Bahasa Inggeris", group: "Teras", compulsory: true, papers: [{ name: "K1", maxMark: 40, weightPercent: 25 }, { name: "K2", maxMark: 60, weightPercent: 25 }, { name: "K3", maxMark: 24, weightPercent: 25 }, { name: "K4", maxMark: 30, weightPercent: 25 }] },
  { name: "Sejarah", group: "Teras", compulsory: true, papers: [{ name: "K1", maxMark: 40 }, { name: "K2", maxMark: 100 }] },
  { name: "Matematik", group: "Teras", compulsory: true, papers: [{ name: "K1", maxMark: 40 }, { name: "K2", maxMark: 100 }] },
  { name: "Pendidikan Islam", group: "Teras", papers: [{ name: "K1", maxMark: 100, weightPercent: 80 }, { name: "K2", maxMark: 100, weightPercent: 20 }] },
  { name: "Pendidikan Moral", group: "Teras", papers: [{ name: "K1", maxMark: 100 }] },
  { name: "Matematik Tambahan", group: "STEM", papers: [{ name: "K1", maxMark: 80 }, { name: "K2", maxMark: 100 }] },
  { name: "Fizik", group: "STEM", papers: [{ name: "K1", maxMark: 40 }, { name: "K2", maxMark: 100 }, { name: "K3", maxMark: 15 }] },
  { name: "Kimia", group: "STEM", papers: [{ name: "K1", maxMark: 40 }, { name: "K2", maxMark: 100 }, { name: "K3", maxMark: 15 }] },
  { name: "Biologi", group: "STEM", papers: [{ name: "K1", maxMark: 40 }, { name: "K2", maxMark: 100 }, { name: "K3", maxMark: 15 }] },
  { name: "Sains", group: "STEM" },
  { name: "Sains Komputer", group: "STEM" },
  { name: "Pertanian", group: "STEM" },
  { name: "Prinsip Perakaunan", group: "Perniagaan", papers: [{ name: "K1", maxMark: 40, weightPercent: 20 }, { name: "K2", maxMark: 100, weightPercent: 60 }, { name: "K3", maxMark: 100, weightPercent: 20 }] },
  { name: "Ekonomi", group: "Perniagaan" },
  { name: "Perniagaan", group: "Perniagaan" },
  { name: "Geografi", group: "Kemanusiaan" },
  { name: "Pendidikan Seni Visual", group: "Kemanusiaan" },
  { name: "Pendidikan Muzik", group: "Kemanusiaan" },
  { name: "Tasawwur Islam", group: "Kemanusiaan" },
  { name: "Pendidikan Al-Quran dan Al-Sunnah", group: "Kemanusiaan" },
  { name: "Pendidikan Syariah Islamiah", group: "Kemanusiaan" },
  { name: "Bahasa Arab", group: "Bahasa", papers: [{ name: "K1", maxMark: 100, weightPercent: 80 }, { name: "K2", maxMark: 50, weightPercent: 20 }] },
  { name: "Bahasa Cina", group: "Bahasa" },
  { name: "Bahasa Tamil", group: "Bahasa" },
  { name: "Bahasa Perancis", group: "Bahasa" },
  { name: "Bahasa Jepun", group: "Bahasa" },
  { name: "Sains Rumah Tangga", group: "Teknikal & Vokasional" },
  { name: "Lukisan Kejuruteraan", group: "Teknikal & Vokasional", papers: [{ name: "K1", maxMark: 70, weightPercent: 70 }, { name: "K2", maxMark: 30, weightPercent: 30 }] },
  { name: "Reka Cipta", group: "Teknikal & Vokasional" },
  { name: "Grafik Komunikasi Teknikal", group: "Teknikal & Vokasional" },
  { name: "Asas Kelestarian", group: "Teknikal & Vokasional" },
  { name: "Pengajian Kejuruteraan Awam", group: "Teknikal & Vokasional" },
  { name: "Pengajian Kejuruteraan Elektrik dan Elektronik", group: "Teknikal & Vokasional", papers: [{ name: "K1", maxMark: 70, weightPercent: 70 }, { name: "K2", maxMark: 30, weightPercent: 30 }] },
  { name: "Pengajian Kejuruteraan Mekanikal", group: "Teknikal & Vokasional", papers: [{ name: "K1", maxMark: 70, weightPercent: 70 }, { name: "K2", maxMark: 30, weightPercent: 30 }] },
]

export const subjectGroups = [...new Set(subjects.map((subject) => subject.group))]

export function gradeForMark(mark: number, grades: GradeBand[]) {
  return [...grades]
    .sort((a, b) => b.minMark - a.minMark)
    .find((grade) => mark >= grade.minMark) ?? grades[grades.length - 1]
}

export function mean(values: number[]) {
  if (values.length === 0) return null
  return values.reduce((sum, value) => sum + value, 0) / values.length
}
