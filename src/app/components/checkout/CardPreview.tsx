import { Wifi } from "lucide-react";

export type CardBrand = "visa" | "mastercard" | "amex" | "jcb" | "generic";

export function detectBrand(number: string): CardBrand {
  const n = number.replace(/\s/g, "");
  if (/^4/.test(n)) return "visa";
  if (/^(5[1-5]|2[2-7])/.test(n)) return "mastercard";
  if (/^3[47]/.test(n)) return "amex";
  if (/^35/.test(n)) return "jcb";
  return "generic";
}

const BRAND_BG: Record<CardBrand, string> = {
  visa: "from-blue-700 via-blue-800 to-indigo-900",
  mastercard: "from-orange-600 via-red-700 to-rose-900",
  amex: "from-emerald-600 via-teal-700 to-slate-800",
  jcb: "from-violet-600 via-purple-800 to-slate-900",
  generic: "from-zinc-700 via-zinc-800 to-zinc-900",
};

const BRAND_LABEL: Record<CardBrand, string> = {
  visa: "VISA",
  mastercard: "Mastercard",
  amex: "AMEX",
  jcb: "JCB",
  generic: "CARD",
};

export function CardPreview({
  number,
  name,
  expiry,
  cvv,
  flipped,
}: {
  number: string;
  name: string;
  expiry: string;
  cvv: string;
  flipped: boolean;
}) {
  const brand = detectBrand(number);
  const masked = (number.replace(/\s/g, "") + "•".repeat(16)).slice(0, 16);
  const groups = masked.match(/.{1,4}/g) ?? [];

  return (
    <div className="[perspective:1200px] w-full max-w-[380px] mx-auto">
      <div
        className={`relative h-[220px] w-full transition-transform duration-500 [transform-style:preserve-3d] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Front */}
        <div
          className={`absolute inset-0 rounded-2xl p-6 bg-gradient-to-br ${BRAND_BG[brand]} text-white shadow-2xl [backface-visibility:hidden] flex flex-col justify-between overflow-hidden`}
        >
          <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10" />
          <div className="absolute -left-6 bottom-0 w-32 h-32 rounded-full bg-white/5" />
          <div className="flex items-start justify-between relative">
            <div className="w-12 h-9 rounded-md bg-gradient-to-br from-yellow-300 to-yellow-600 shadow-inner" />
            <Wifi className="w-6 h-6 rotate-90 opacity-80" />
          </div>
          <div className="relative">
            <div className="font-mono text-xl tracking-[0.2em] flex gap-3">
              {groups.map((g, i) => (
                <span key={i}>{g}</span>
              ))}
            </div>
          </div>
          <div className="flex items-end justify-between relative">
            <div>
              <div className="text-[10px] uppercase opacity-70">Cardholder</div>
              <div className="font-medium tracking-wider uppercase truncate max-w-[200px]">
                {name || "YOUR NAME"}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase opacity-70">Expires</div>
              <div className="font-medium tracking-wider">{expiry || "MM/YY"}</div>
            </div>
            <div className="text-xl font-bold italic">{BRAND_LABEL[brand]}</div>
          </div>
        </div>

        {/* Back */}
        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${BRAND_BG[brand]} text-white shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] overflow-hidden`}
        >
          <div className="w-full h-12 bg-black/60 mt-6" />
          <div className="px-6 mt-4">
            <div className="bg-white/90 text-black px-3 py-2 rounded text-right font-mono tracking-widest">
              {cvv || "•••"}
            </div>
            <div className="text-[10px] uppercase opacity-70 mt-2">CVV / Security code</div>
          </div>
          <div className="absolute bottom-4 right-6 text-xl font-bold italic">{BRAND_LABEL[brand]}</div>
        </div>
      </div>
    </div>
  );
}
