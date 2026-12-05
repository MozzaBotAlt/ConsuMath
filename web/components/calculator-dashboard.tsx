"use client"

import { useMemo, useState } from "react"
import { ArrowDownRight, ArrowUpRight, BookOpen, Check, ChevronDown, CircleHelp, Command, GraduationCap, Settings2, SlidersHorizontal, Sparkles } from "lucide-react"
import { ThresholdAdmin } from "@/components/threshold-admin"
import { defaultGrades, gradeForMark, subjectGroups, subjects, type GradeBand } from "@/lib/grade-data"

type SubjectState = { enabled: boolean; mark: string; target: string; creditHours: string }

const initialSubjects: Record<string, SubjectState> = Object.fromEntries(subjects.map((subject) => [
  subject.name,
  { enabled: subject.compulsory ?? subject.name === "Pendidikan Islam", mark: "", target: "A", creditHours: "1" },
]))

function formatPng(value: number | null) {
  return value === null ? "—" : value.toFixed(2)
}

function weightedPng(entries: { point: number; creditHours: number }[]) {
  const totalCredits = entries.reduce((sum, entry) => sum + entry.creditHours, 0)
  if (totalCredits === 0) return null
  return entries.reduce((sum, entry) => sum + entry.point * entry.creditHours, 0) / totalCredits
}

export function CalculatorDashboard() {
  const [view, setView] = useState<"calculator" | "admin">("calculator")
  const [grades, setGrades] = useState<GradeBand[]>(() => defaultGrades.map((grade) => ({ ...grade })))
  const [subjectState, setSubjectState] = useState(initialSubjects)

  const activeSubjects = subjects.filter((subject) => subjectState[subject.name].enabled)
  const currentResults = useMemo(() => activeSubjects.flatMap((subject) => {
    const state = subjectState[subject.name]
    const mark = Number(state.mark)
    const creditHours = Number(state.creditHours)
    if (!state.mark || !Number.isFinite(mark) || mark < 0 || mark > 100 || !Number.isFinite(creditHours) || creditHours <= 0) return []
    return [{ point: gradeForMark(mark, grades).point, creditHours }]
  }), [activeSubjects, grades, subjectState])
  const targetResults = useMemo(() => activeSubjects.flatMap((subject) => {
    const state = subjectState[subject.name]
    const targetGrade = grades.find((grade) => grade.grade === state.target)
    const creditHours = Number(state.creditHours)
    if (!targetGrade || !Number.isFinite(creditHours) || creditHours <= 0) return []
    return [{ point: targetGrade.point, creditHours }]
  }), [activeSubjects, grades, subjectState])
  const currentPng = weightedPng(currentResults)
  const targetPng = weightedPng(targetResults)
  const subjectsWithMarks = currentResults.length
  const currentCreditHours = currentResults.reduce((sum, entry) => sum + entry.creditHours, 0)

  function updateSubject(name: string, changes: Partial<SubjectState>) {
    setSubjectState((previous) => ({ ...previous, [name]: { ...previous[name], ...changes } }))
  }

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-line bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <a href="#utama" className="flex items-center gap-3" aria-label="PNG MRSM halaman utama">
            <div className="brand-mark"><span>M</span></div>
            <div className="leading-tight"><div className="text-sm font-semibold tracking-wide">PNG <span className="text-primary">MRSM</span></div><div className="mt-1 text-[10px] uppercase tracking-[0.17em] text-muted">SPM score planner</div></div>
          </a>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-muted sm:flex"><span className="size-1.5 rounded-full bg-primary" /> Sesi pelajar</div>
            <button type="button" onClick={() => setView(view === "calculator" ? "admin" : "calculator")} className={view === "admin" ? "button-secondary" : "nav-admin"} aria-label={view === "admin" ? "Kembali ke kalkulator" : "Buka tetapan pentadbir"}>
              {view === "admin" ? <BookOpen size={16} /> : <Settings2 size={16} />}<span className="hidden sm:inline">{view === "admin" ? "Kalkulator" : "Admin"}</span>
            </button>
          </div>
        </div>
      </header>

      <div id="utama" className="mx-auto grid max-w-[1440px] gap-7 px-4 py-7 sm:px-8 sm:py-10 lg:grid-cols-[224px_minmax(0,1fr)] lg:gap-11">
        <aside className="hidden lg:block">
          <div className="sticky top-24 flex flex-col gap-8">
            <div className="side-label">RUANG AKADEMIK</div>
            <nav aria-label="Navigasi utama" className="flex flex-col gap-1">
              <button onClick={() => setView("calculator")} className={`side-link ${view === "calculator" ? "side-link-active" : ""}`}><SlidersHorizontal size={17} />Kalkulator PNG</button>
              <button onClick={() => setView("admin")} className={`side-link ${view === "admin" ? "side-link-active" : ""}`}><Settings2 size={17} />Tetapan gred</button>
            </nav>
            <div className="side-note">
              <div className="flex items-center gap-2 text-primary"><GraduationCap size={17} /><span className="text-xs font-medium">Rancang dengan jelas</span></div>
              <p className="mt-3 text-xs leading-relaxed text-muted">Masukkan markah terkini, pilih subjek dan tetapkan gred sasaran untuk melihat PNG perancangan.</p>
            </div>
            <div className="flex items-center gap-2 px-3 text-[11px] text-muted"><Command size={13} /> MRSM • MALAYSIA</div>
          </div>
        </aside>

        <div className="min-w-0">
          {view === "admin" ? <ThresholdAdmin grades={grades} onGradesChange={setGrades} /> : (
            <div className="flex flex-col gap-7">
              <section className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div className="flex flex-col gap-3">
                  <div className="eyebrow flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary" /> PERANCANGAN AKADEMIK · SPM</div>
                  <h1 className="max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">Nampak sasaran.<br className="hidden sm:block" /> Rancang langkah seterusnya.</h1>
                  <p className="max-w-xl text-sm leading-relaxed text-muted">Masukkan markah, jam kredit dan gred sasaran. PNG mengikuti purata mata nilaian berwajaran kredit.</p>
                </div>
                <div className="flex items-center gap-2 self-start rounded-full border border-line px-3 py-2 text-xs text-muted md:self-auto"><Sparkles size={14} className="text-primary" /> SPM • Semua aliran</div>
              </section>

              <section aria-label="Ringkasan PNG" className="grid gap-3 sm:grid-cols-3">
                <SummaryCard label="PNG semasa" value={formatPng(currentPng)} meta={subjectsWithMarks ? `${subjectsWithMarks} subjek · ${currentCreditHours} jam kredit` : "Isi markah untuk mula"} featured />
                <SummaryCard label="PNG sasaran" value={formatPng(targetPng)} meta={`${targetResults.reduce((sum, entry) => sum + entry.creditHours, 0)} jam kredit`} />
                <SummaryCard label="Subjek aktif" value={String(activeSubjects.length).padStart(2, "0")} meta="Boleh ubah ikut pakej anda" />
              </section>

              <div className="subtle-panel flex items-start gap-3 px-4 py-3.5"><CircleHelp size={16} className="mt-0.5 shrink-0 text-primary" /><p className="text-xs leading-relaxed text-muted">PNG = Σ(mata nilaian × jam kredit) ÷ Σ(jam kredit). Isi jam kredit sebenar setiap subjek; nilai awal 1 hanya untuk simulasi. Skala gred masih boleh disemak oleh pentadbir di tab Admin.</p></div>

              <section className="panel overflow-hidden">
                <div className="flex flex-col justify-between gap-3 border-b border-line px-4 py-4 sm:flex-row sm:items-center sm:px-6">
                  <div><h2 className="font-semibold">Subjek SPM</h2><p className="mt-1 text-xs text-muted">Tandakan subjek yang diambil. Masukkan markah akhir 0–100 selepas pemberat kertas dalam panduan digunakan.</p></div>
                  <button type="button" onClick={() => setSubjectState((previous) => Object.fromEntries(Object.entries(previous).map(([name, value]) => [name, { ...value, enabled: true }])))} className="button-tertiary"><Check size={14} /> Pilih semua</button>
                </div>
                <div className="grid gap-0 xl:grid-cols-[minmax(0,1fr)_285px]">
                  <div className="min-w-0 divide-y divide-line/80">
                    {subjectGroups.map((group) => {
                      const groupSubjects = subjects.filter((subject) => subject.group === group)
                      const enabledCount = groupSubjects.filter((subject) => subjectState[subject.name].enabled).length
                      return (
                        <details key={group} open className="group/section">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
                            <div className="flex items-center gap-3"><ChevronDown size={15} className="text-muted transition-transform group-open/section:rotate-0 -rotate-90" /><span className="text-sm font-medium">{group}</span><span className="rounded-full border border-line px-2 py-0.5 text-[10px] tabular-nums text-muted">{enabledCount}/{groupSubjects.length}</span></div>
                            <span className="hidden text-[10px] uppercase tracking-[0.12em] text-muted sm:inline">DIPILIH / MARKAH / KREDIT / SASARAN</span>
                          </summary>
                          <div className="flex flex-col">
                            {groupSubjects.map((subject) => {
                              const state = subjectState[subject.name]
                              const current = state.mark === "" ? null : gradeForMark(Number(state.mark), grades)
                              const target = grades.find((grade) => grade.grade === state.target) ?? grades[1]
                              const gap = state.mark === "" ? null : target.minMark - Number(state.mark)
                              return (
                                <div key={subject.name} className={`subject-row ${state.enabled ? "" : "subject-row-disabled"}`}>
                                  <button type="button" aria-label={`${state.enabled ? "Nyahpilih" : "Pilih"} ${subject.name}`} aria-pressed={state.enabled} onClick={() => updateSubject(subject.name, { enabled: !state.enabled })} className={`subject-toggle ${state.enabled ? "subject-toggle-on" : ""}`}><Check size={12} /></button>
                                  <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium">{subject.name}</div><div className="mt-1 text-[11px] text-muted">{current ? `Gred semasa ${current.grade}` : subject.compulsory ? "Subjek teras" : "Pilihan"}</div></div>
                                  <label className="sr-only" htmlFor={`mark-${subject.name}`}>Markah semasa {subject.name}</label>
                                  <div className="mark-cell"><input id={`mark-${subject.name}`} aria-label={`Markah semasa ${subject.name}`} type="number" inputMode="decimal" min={0} max={100} placeholder="—" value={state.mark} disabled={!state.enabled} onChange={(event) => updateSubject(subject.name, { mark: event.target.value })} className="mark-input" /><span className="text-[10px] text-muted">/100</span></div>
                                  <label className="sr-only" htmlFor={`credit-${subject.name}`}>Jam kredit {subject.name}</label>
                                  <div className="credit-cell"><input id={`credit-${subject.name}`} aria-label={`Jam kredit ${subject.name}`} title="Jam kredit subjek" type="number" inputMode="decimal" min={0.1} max={40} step="0.1" value={state.creditHours} disabled={!state.enabled} onChange={(event) => updateSubject(subject.name, { creditHours: event.target.value })} className="mark-input credit-input" /><span className="text-[10px] text-muted">jam</span></div>
                                  <label className="sr-only" htmlFor={`target-${subject.name}`}>Gred sasaran {subject.name}</label>
                                  <div className="target-cell"><select id={`target-${subject.name}`} aria-label={`Gred sasaran ${subject.name}`} disabled={!state.enabled} value={state.target} onChange={(event) => updateSubject(subject.name, { target: event.target.value })} className="grade-select">{grades.map((grade) => <option key={grade.grade} value={grade.grade}>{grade.grade}</option>)}</select><span className="target-mark">{target.minMark}</span></div>
                                  <div className="gap-cell" aria-label={gap === null ? "Belum ada markah semasa" : gap > 0 ? `Perlu ${gap} markah lagi` : "Sasaran dicapai"}>{gap === null ? <span className="text-muted">—</span> : gap > 0 ? <span className="gap-up"><ArrowUpRight size={13} />{gap}</span> : <span className="gap-met"><ArrowDownRight size={13} />{Math.abs(gap)}</span>}</div>
                                </div>
                              )
                            })}
                          </div>
                        </details>
                      )
                    })}
                  </div>

                  <aside className="border-t border-line bg-surface/45 p-4 sm:p-6 xl:border-l xl:border-t-0" aria-label="Cara membaca sasaran">
                    <div className="sticky top-24 flex flex-col gap-5">
                      <div><div className="side-label">RINGKASAN SASARAN</div><div className="mt-3 flex items-end gap-2"><span className="font-mono text-4xl font-medium tracking-tight text-primary">{formatPng(targetPng)}</span><span className="mb-1 text-xs text-muted">PNG sasaran</span></div></div>
                      <div className="h-px bg-line" />
                      <div className="flex flex-col gap-3 text-xs">
                        <div className="flex items-center justify-between gap-3"><span className="text-muted">PNG semasa</span><span className="font-mono text-sm">{formatPng(currentPng)}</span></div>
                        <div className="flex items-center justify-between gap-3"><span className="text-muted">Markah direkodkan</span><span className="tabular-nums">{subjectsWithMarks}/{activeSubjects.length}</span></div>
                        <div className="flex items-center justify-between gap-3"><span className="text-muted">Subjek tidak diambil</span><span className="tabular-nums">{subjects.length - activeSubjects.length}</span></div>
                      </div>
                      <div className="rounded-lg border border-line p-3"><div className="text-xs font-medium">Formula PNG berwajaran</div><p className="mt-1.5 text-xs leading-relaxed text-muted">Jumlah (mata nilaian × jam kredit) dibahagi jumlah jam kredit. PNG semasa hanya mengira subjek yang mempunyai markah.</p></div>
                      <div className="rounded-lg border border-line p-3"><div className="text-xs font-medium">Markah minimum sasaran</div><p className="mt-1.5 text-xs leading-relaxed text-muted">Angka di sebelah gred sasaran ialah markah minimum yang diperlukan mengikut sempadan semasa.</p></div>
                      <div className="flex flex-col gap-2 text-[11px] text-muted"><div className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary" /> Markah yang masih diperlukan</div><div className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-muted" /> Sasaran sudah dicapai</div></div>
                    </div>
                  </aside>
                </div>
                <footer className="flex flex-col items-start justify-between gap-3 border-t border-line px-4 py-3 text-[11px] text-muted sm:flex-row sm:items-center sm:px-6"><span>Rujukan: <a className="text-primary underline-offset-4 hover:underline" href="https://sites.google.com/view/uppmcentermrsmsemporna/panduan-pengiraan-png-markah" target="_blank" rel="noreferrer">Panduan Pengiraan PNG UPPM MRSM Semporna</a></span><button type="button" onClick={() => { setSubjectState(initialSubjects); setGrades(defaultGrades.map((grade) => ({ ...grade }))) }} className="button-tertiary">Set semula</button></footer>
              </section>
              <footer className="flex flex-col gap-1 pb-5 text-[11px] leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between"><span>PNG MRSM ialah alat perancangan pelajar, bukan keputusan rasmi.</span><span>Semak dengan guru atau maktab anda.</span></footer>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

function SummaryCard({ label, value, meta, featured = false }: { label: string; value: string; meta: string; featured?: boolean }) {
  return <div className={`summary-card ${featured ? "summary-card-featured" : ""}`}><div className="text-xs text-muted">{label}</div><div className={`mt-3 font-mono text-3xl font-medium tabular-nums tracking-tight ${featured ? "text-primary" : ""}`}>{value}</div><div className="mt-2 text-[11px] text-muted">{meta}</div></div>
}
