import { BadgeCheck, Banknote, CalendarCheck, Fingerprint, KanbanSquare, LayoutGrid, MessagesSquare, Plane, Receipt } from "lucide-react";

/** Ilustrasi layar web D-Kantor (bukan screenshot) — warna mengikuti tema app (volt lime + violet, gelap). */

const nav = [
  { icon: LayoutGrid, label: "Dasbor", active: true },
  { icon: Fingerprint, label: "Absensi" },
  { icon: Plane, label: "Cuti" },
  { icon: BadgeCheck, label: "Persetujuan", badge: 3 },
  { icon: Receipt, label: "Reimburse" },
  { icon: Banknote, label: "Penggajian" },
  { icon: KanbanSquare, label: "Tugas" },
  { icon: MessagesSquare, label: "Chat", badge: 2 },
];

const bars = [62, 74, 70, 81, 77, 88, 92];

const approvals = [
  { who: "Dewi Lestari", what: "Cuti tahunan · 3 hari", tone: "bg-amber-400/15 text-amber-300" },
  { who: "Budi Santoso", what: "Reimburse · Rp355.000", tone: "bg-violet-400/15 text-violet-300" },
  { who: "Rina Wulan", what: "Lembur · 2 jam", tone: "bg-sky-400/15 text-sky-300" },
];

function Browser() {
  return (
    <div className="w-[520px] max-w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0b10] shadow-2xl shadow-black/60">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-lime-400/70" />
        <span className="ml-3 rounded-md bg-white/5 px-3 py-0.5 text-[10px] text-white/40">kantor.d-tech.works</span>
      </div>
      <div className="flex text-[10px] text-white/80">
        <aside className="hidden w-28 shrink-0 space-y-1 border-r border-white/5 p-2.5 sm:block">
          <p className="mb-2 font-semibold text-lime-300">D-Kantor</p>
          {nav.map(({ icon: Icon, label, active, badge }) => (
            <p
              key={label}
              className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 ${active ? "bg-lime-400/10 text-lime-300 ring-1 ring-lime-400/30" : "text-white/55"}`}
            >
              <Icon size={11} className="shrink-0" /> {label}
              {badge && <span className="ml-auto rounded-full bg-lime-400 px-1 text-[8px] font-bold text-black">{badge}</span>}
            </p>
          ))}
        </aside>
        <main className="min-w-0 flex-1 space-y-2.5 p-3">
          <p className="font-mono text-[8px] tracking-[0.25em] text-lime-300">DASBOR</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              ["Hadir hari ini", "31/36", "text-lime-300"],
              ["Cuti", "3", "text-violet-300"],
              ["Gaji bersih", "Rp273 jt", "text-emerald-300"],
            ].map(([label, value, tone]) => (
              <div key={label} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
                <p className="text-[8px] uppercase text-white/45">{label}</p>
                <p className={`mt-0.5 text-sm font-semibold ${tone}`}>{value}</p>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
            <p className="mb-1.5 flex items-center gap-1 text-white/60">
              <CalendarCheck size={10} /> Kehadiran 7 hari
            </p>
            <div className="flex h-14 items-end gap-1.5">
              {bars.map((h, i) => (
                <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-violet-500/60 to-lime-300" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="space-y-1 rounded-lg border border-white/10 bg-white/[0.03] p-2">
            <p className="text-white/60">Menunggu persetujuan</p>
            {approvals.map((a) => (
              <p key={a.who} className="flex items-center gap-2">
                <span className="h-4 w-4 rounded-full bg-gradient-to-br from-lime-300 to-violet-500" />
                <span className="font-medium">{a.who}</span>
                <span className={`ml-auto rounded px-1.5 py-0.5 text-[8px] ${a.tone}`}>{a.what}</span>
              </p>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

function PayslipCard() {
  return (
    <div className="w-[190px] shrink-0 rounded-2xl border border-lime-400/30 bg-[#0d0f14] p-3 text-[10px] text-white/80 shadow-2xl shadow-black/60">
      <p className="font-mono text-[8px] text-white/40">SLIP/2026/11/0004</p>
      <p className="text-xs font-semibold">Slip gaji · November</p>
      <div className="mt-2 space-y-1">
        <p className="flex justify-between"><span>Gaji pokok</span><span>Rp4.950.000</span></p>
        <p className="flex justify-between"><span>Tunjangan</span><span>Rp1.155.000</span></p>
        <p className="flex justify-between text-rose-300"><span>BPJS</span><span>-Rp198.000</span></p>
        <p className="flex justify-between text-rose-300"><span>PPh 21 (TER)</span><span>-Rp15.824</span></p>
      </div>
      <p className="mt-2 flex justify-between border-t border-white/10 pt-2 font-semibold text-lime-300">
        <span>Diterima</span><span>Rp5.891.176</span>
      </p>
    </div>
  );
}

export default function DKantorMockup() {
  return (
    <div className="relative flex items-center justify-center" aria-label="Illustration of the D-Kantor web app" role="img">
      <div className="absolute inset-0 -z-10 rounded-full bg-lime-400/15 blur-3xl" />
      <Browser />
      <div className="absolute -bottom-6 right-0 hidden rotate-3 sm:block">
        <PayslipCard />
      </div>
    </div>
  );
}
