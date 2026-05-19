import { useEffect, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CheckCircle2, Download, Mail, PlayCircle, Receipt, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { formatIDR, formatUSD, getPlan, PPN_RATE } from "../data/plans";
import { getMethod } from "../data/paymentMethods";

export function PaymentSuccessPage() {
  const navigate = useNavigate();
  const { state } = useLocation() as {
    state?: { planId?: string; methodId?: string; email?: string; discount?: number };
  };

  const plan = useMemo(() => getPlan(state?.planId), [state?.planId]);
  const method = useMemo(() => getMethod(state?.methodId), [state?.methodId]);
  const discount = state?.discount ?? 0;
  const discounted = Math.max(0, plan.priceIDR - discount);
  const ppn = Math.round(discounted * PPN_RATE);
  const total = discounted + ppn;
  const txId = useMemo(
    () => `NFX-${Date.now().toString().slice(-8)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    [],
  );

  useEffect(() => {
    const fire = (opts: confetti.Options) =>
      confetti({ particleCount: 80, spread: 70, startVelocity: 35, ticks: 200, ...opts });
    fire({ origin: { x: 0.2, y: 0.4 }, colors: ["#e50914", "#ffffff", "#f5f5f1"] });
    fire({ origin: { x: 0.8, y: 0.4 }, colors: ["#e50914", "#ffffff", "#f5f5f1"] });
    const t = setTimeout(
      () =>
        fire({
          origin: { x: 0.5, y: 0.3 },
          particleCount: 120,
          colors: ["#e50914", "#22c55e", "#ffffff"],
        }),
      400,
    );
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-[#141414] text-white flex items-center justify-center px-4 py-10">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 border border-green-500/40 mb-5">
            <CheckCircle2 className="w-12 h-12 text-green-400" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-xs uppercase tracking-wider text-gray-300 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" /> Welcome aboard
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Payment successful!</h1>
          <p className="text-gray-400">
            You're now a Netflix <span className="text-white">{plan.name}</span> member. A receipt has been sent
            to <span className="text-white">{state?.email || "your inbox"}</span>.
          </p>
        </div>

        <div className="bg-[#1f1f1f] border border-white/10 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-red-500" />
              <span className="font-semibold">Order receipt</span>
            </div>
            <button className="text-xs flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/10 hover:bg-white/20">
              <Download className="w-3.5 h-3.5" /> Download PDF
            </button>
          </div>
          <div className="space-y-2.5 text-sm">
            <Row label="Transaction ID" value={<span className="font-mono">{txId}</span>} />
            <Row label="Date" value={new Date().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })} />
            <Row label="Plan" value={`Netflix ${plan.name} · ${plan.resolution}`} />
            <Row label="Payment method" value={method?.name ?? "—"} />
            <div className="border-t border-white/10 my-3" />
            <Row label="Subscription" value={formatIDR(plan.priceIDR)} />
            {discount > 0 && <Row label="Promo discount" value={`− ${formatIDR(discount)}`} valueClass="text-green-400" />}
            <Row label="VAT (PPN 11%)" value={formatIDR(ppn)} />
            <div className="border-t border-white/10 my-3" />
            <div className="flex items-center justify-between font-bold text-lg">
              <span>Total paid</span>
              <span>{formatIDR(total)}</span>
            </div>
            <div className="text-xs text-gray-400 text-right">≈ {formatUSD((total / plan.priceIDR) * plan.priceUSD)}</div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-gray-400 bg-black/30 rounded p-3">
            <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
            <span>Next charge: {new Date(Date.now() + 30 * 86400000).toLocaleDateString("en-GB", { dateStyle: "long" })} · {formatIDR(total)}</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3.5 rounded bg-red-600 hover:bg-red-700 font-semibold inline-flex items-center justify-center gap-2"
          >
            <PlayCircle className="w-5 h-5" /> Start watching
          </button>
          <Link
            to="/billing"
            className="px-6 py-3.5 rounded bg-white/10 hover:bg-white/20 font-semibold inline-flex items-center justify-center gap-2"
          >
            <Receipt className="w-5 h-5" /> View billing
          </Link>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, valueClass = "" }: { label: string; value: React.ReactNode; valueClass?: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-400">{label}</span>
      <span className={valueClass || "text-white"}>{value}</span>
    </div>
  );
}
