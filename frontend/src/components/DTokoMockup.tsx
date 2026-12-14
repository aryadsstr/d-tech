import { BarChart3, Boxes, LayoutGrid, Package, ScanBarcode, ShoppingBag, Store, Wallet } from "lucide-react";

/** Ilustrasi layar kasir web D-Toko (bukan screenshot) — warna mengikuti tema app ("Pasar senja": tangerine, teal, krem). */

const nav = [
  { icon: LayoutGrid, label: "Dasbor" },
  { icon: ShoppingBag, label: "Pesanan", badge: 4 },
  { icon: Wallet, label: "Kasir", active: true },
  { icon: Package, label: "Produk" },
  { icon: Boxes, label: "Stok" },
  { icon: BarChart3, label: "Laporan" },
  { icon: Store, label: "Etalase" },
];

const catalog = [
  { name: "Gayo Wine 250 g", price: "Rp98.000", stock: "47", tone: "from-orange-300 to-amber-500" },
  { name: "Toraja Sapan 250 g", price: "Rp92.000", stock: "21", tone: "from-amber-200 to-orange-400" },
  { name: "V60 Dripper", price: "Rp135.000", stock: "8", tone: "from-teal-300 to-emerald-500" },
  { name: "Kertas filter", price: "Rp45.000", stock: "3", tone: "from-stone-200 to-stone-400", low: true },
];

const cart = [
  ["Gayo Wine 250 g", "2", "Rp196.000"],
  ["V60 Dripper", "1", "Rp135.000"],
];

function Browser() {
  return (
    <div className="w-[520px] max-w-full overflow-hidden rounded-2xl border border-white/10 bg-[#120d0a] shadow-2xl shadow-black/60">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-teal-400/70" />
        <span className="ml-3 rounded-md bg-white/5 px-3 py-0.5 text-[10px] text-white/40">toko.d-tech.works/kasir</span>
      </div>
      <div className="flex text-[10px] text-white/80">
        <aside className="hidden w-24 shrink-0 space-y-1 border-r border-white/5 p-2.5 sm:block">
          <p className="mb-2 font-semibold text-orange-400">D-Toko</p>
          {nav.map(({ icon: Icon, label, active, badge }) => (
            <p
              key={label}
              className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 ${active ? "bg-orange-500/15 text-orange-300 ring-1 ring-orange-400/30" : "text-white/55"}`}
            >
              <Icon size={11} className="shrink-0" /> {label}
              {badge && <span className="ml-auto rounded-full bg-orange-500 px-1 text-[8px] font-bold text-white">{badge}</span>}
            </p>
          ))}
        </aside>
        <main className="grid min-w-0 flex-1 grid-cols-[1fr_150px] gap-2.5 p-3">
          <div className="min-w-0 space-y-2">
            <p className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 text-white/40">
              <ScanBarcode size={11} className="text-teal-300" /> Scan barcode atau cari barang
            </p>
            <div className="grid grid-cols-2 gap-2">
              {catalog.map((c) => (
                <div key={c.name} className="rounded-lg border border-white/10 bg-white/[0.03] p-1.5">
                  <span className={`block h-9 rounded-md bg-gradient-to-br ${c.tone} opacity-80`} />
                  <p className="mt-1 truncate font-medium">{c.name}</p>
                  <p className="flex justify-between text-[8px]">
                    <span className="text-white/60">{c.price}</span>
                    <span className={c.low ? "text-orange-300" : "text-teal-300"}>stok {c.stock}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col rounded-lg border border-white/10 bg-[#fff8f1] p-2 text-[#2a1d14]">
            <p className="font-semibold">Keranjang</p>
            <div className="mt-1.5 space-y-1">
              {cart.map(([name, qty, total]) => (
                <p key={name} className="flex justify-between gap-1 text-[8px]">
                  <span className="truncate">{qty}× {name}</span>
                  <span className="shrink-0">{total}</span>
                </p>
              ))}
            </div>
            <p className="mt-auto flex justify-between border-t border-black/10 pt-1.5 font-semibold">
              <span>Total</span>
              <span>Rp331.000</span>
            </p>
            <p className="mt-1.5 rounded-md bg-[#ff6b2c] py-1 text-center font-semibold text-white">Bayar</p>
          </div>
        </main>
      </div>
    </div>
  );
}

function ReceiptCard() {
  return (
    <div className="w-[170px] shrink-0 rounded-xl border border-white/10 bg-[#fdfbf7] p-3 font-mono text-[9px] text-stone-800 shadow-2xl shadow-black/60">
      <p className="text-center font-bold">KOPI SENJA</p>
      <p className="text-center text-[8px] text-stone-500">POS-261214-0001</p>
      <div className="my-1.5 border-t border-dashed border-stone-400" />
      <p className="flex justify-between"><span>2x Gayo Wine</span><span>196.000</span></p>
      <p className="flex justify-between"><span>1x V60 Dripper</span><span>135.000</span></p>
      <div className="my-1.5 border-t border-dashed border-stone-400" />
      <p className="flex justify-between font-bold"><span>TOTAL</span><span>331.000</span></p>
      <p className="flex justify-between"><span>Tunai</span><span>350.000</span></p>
      <p className="flex justify-between text-teal-700"><span>Kembali</span><span>19.000</span></p>
    </div>
  );
}

export default function DTokoMockup() {
  return (
    <div className="relative flex items-center justify-center" aria-label="Illustration of the D-Toko point-of-sale screen" role="img">
      <div className="absolute inset-0 -z-10 rounded-full bg-orange-500/15 blur-3xl" />
      <Browser />
      <div className="absolute -bottom-16 -right-2 hidden -rotate-3 sm:block">
        <ReceiptCard />
      </div>
    </div>
  );
}
