import { Bike, Check, MapPin, MessageCircle, Phone, Search, Star } from "lucide-react";

/** Ilustrasi layar aplikasi D-Warunk (bukan screenshot) — warna mengikuti tema app (emerald). */

function Phone_({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative w-[230px] shrink-0 rounded-[2.2rem] border border-white/15 bg-[#0b0f17] p-2 shadow-2xl shadow-black/60 ${className}`}
    >
      <div className="absolute left-1/2 top-3 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-black" />
      <div className="h-[460px] overflow-hidden rounded-[1.8rem] bg-slate-50 text-slate-800">{children}</div>
    </div>
  );
}

const warungs = [
  { name: "Warung Bu Ani", km: "0,4", fee: "Gratis ongkir", rating: "4,9", open: true },
  { name: "Toko Berkah Jaya", km: "0,9", fee: "Ongkir Rp2.000", rating: "4,8", open: true },
  { name: "Warung Mang Ujang", km: "1,3", fee: "Ongkir Rp3.500", rating: "4,7", open: true },
  { name: "Kios Sari Rasa", km: "1,8", fee: "Ongkir Rp4.000", rating: "4,6", open: false },
];

function BuyerHome() {
  return (
    <div className="text-[11px]">
      <div className="bg-emerald-600 px-4 pb-4 pt-9 text-white">
        <p className="flex items-center gap-1 text-[10px] opacity-80">
          <MapPin size={11} /> Antar ke
        </p>
        <p className="font-semibold">Rumah · Cimahi Tengah</p>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-slate-400">
          <Search size={12} /> Cari beras, telur, galon…
        </div>
      </div>
      <p className="px-4 pb-1 pt-3 font-semibold text-slate-700">Warung dalam jangkauan</p>
      <ul className="space-y-2 px-3">
        {warungs.map((w) => (
          <li key={w.name} className={`flex gap-3 rounded-xl bg-white p-2.5 shadow-sm ${w.open ? "" : "opacity-50"}`}>
            <div className="h-11 w-11 shrink-0 rounded-lg bg-gradient-to-br from-emerald-200 to-emerald-500" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-slate-800">{w.name}</p>
              <p className="text-[10px] text-slate-500">
                {w.km} km · {w.fee}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[10px]">
                <Star size={10} className="fill-amber-400 text-amber-400" /> {w.rating}
                <span className={`ml-auto rounded px-1.5 ${w.open ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-500"}`}>
                  {w.open ? "Buka" : "Tutup"}
                </span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const steps = [
  { label: "Pesanan dibuat", time: "10.02", done: true },
  { label: "Diterima warung", time: "10.03", done: true },
  { label: "Diproses", time: "10.05", done: true },
  { label: "Sedang diantar", time: "10.14", done: true, active: true },
  { label: "Selesai", time: "", done: false },
];

function OrderTracking() {
  return (
    <div className="text-[11px]">
      <div className="px-4 pb-3 pt-9">
        <p className="text-[10px] text-slate-500">DW-20261207-0042</p>
        <p className="text-sm font-semibold">Warung Bu Ani</p>
      </div>
      <div className="mx-3 rounded-xl bg-emerald-600 p-3 text-white">
        <p className="flex items-center gap-2 font-semibold">
          <Bike size={14} /> Pesanan sedang diantar
        </p>
        <p className="mt-1 text-[10px] opacity-85">Perkiraan tiba ± 5 menit</p>
      </div>
      <ol className="mx-3 mt-3 space-y-0 rounded-xl bg-white p-3 shadow-sm">
        {steps.map((s, i) => (
          <li key={s.label} className="relative flex gap-3 pb-3 last:pb-0">
            {i < steps.length - 1 && (
              <span className={`absolute left-[7px] top-4 h-full w-px ${s.done ? "bg-emerald-400" : "bg-slate-200"}`} />
            )}
            <span
              className={`relative z-10 mt-0.5 flex h-4 w-4 items-center justify-center rounded-full ${
                s.active ? "bg-emerald-600 ring-4 ring-emerald-100" : s.done ? "bg-emerald-500" : "bg-slate-200"
              }`}
            >
              {s.done && <Check size={9} className="text-white" />}
            </span>
            <span className={s.done ? "text-slate-800" : "text-slate-400"}>{s.label}</span>
            <span className="ml-auto text-[10px] text-slate-400">{s.time}</span>
          </li>
        ))}
      </ol>
      <div className="mx-3 mt-3 flex gap-2">
        <span className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-emerald-600 py-2 font-medium text-emerald-700">
          <MessageCircle size={12} /> Chat
        </span>
        <span className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-emerald-600 py-2 font-medium text-emerald-700">
          <Phone size={12} /> Telepon
        </span>
      </div>
      <div className="mx-3 mt-3 rounded-xl bg-white p-3 text-[10px] shadow-sm">
        <p className="flex justify-between"><span>Subtotal</span><span>Rp48.500</span></p>
        <p className="flex justify-between text-slate-500"><span>Ongkir (0,4 km)</span><span>Gratis</span></p>
        <p className="flex justify-between text-slate-500"><span>Biaya layanan</span><span>Rp1.000</span></p>
        <p className="mt-1 flex justify-between border-t pt-1 font-semibold"><span>Total · COD</span><span>Rp49.500</span></p>
      </div>
    </div>
  );
}

export default function DWarunkMockup() {
  return (
    <div className="relative flex items-center justify-center" aria-label="Illustration of the D-Warunk buyer app" role="img">
      <div className="absolute inset-0 -z-10 rounded-full bg-emerald-500/20 blur-3xl" />
      <Phone_ className="-rotate-6 translate-y-4">
        <BuyerHome />
      </Phone_>
      <Phone_ className="-ml-16 rotate-3 hidden sm:block">
        <OrderTracking />
      </Phone_>
    </div>
  );
}
