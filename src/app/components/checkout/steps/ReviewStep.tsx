import { useState } from "react";
import { Loader2, Lock, Pencil } from "lucide-react";
import { formatIDR, formatUSD, PPN_RATE, type Plan } from "../../../data/plans";
import { getMethod } from "../../../data/paymentMethods";
import { MethodBadge } from "../MethodBadge";

export function ReviewStep({
  plan,
  account,
  methodId,
  cardInfo,
  promo,
  onBack,
  onPay,
}: {
  plan: Plan;
  account: { email: string };
  methodId: string;
  cardInfo?: { last4: string; brand: string };
  promo?: { code: string; discountIDR: number };
  onBack: () => void;
  onPay: () => void;
}) {
  const [agree, setAgree] = useState(false);
  const [marketing, setMarketing] = useState(true);
  const [processing, setProcessing] = useState(false);

  const subtotal = plan.priceIDR;
  const discount = promo?.discountIDR ?? 0;
  const discounted = Math.max(0, subtotal - discount);
  const ppn = Math.round(discounted * PPN_RATE);
  const total = discounted + ppn;
  const method = getMethod(methodId);

  const submit = () => {
    if (!agree || processing) return;
    setProcessing(true);
    setTimeout(onPay, 1500);
  };

  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold mb-2">Review your order</h2>
      <p className="text-gray-400 mb-8">
        Check everything looks right. Your subscription starts as soon as we confirm payment.
      </p>

      <div className="space-y-3 mb-6">
        {/* Plan */}
        <ReviewRow
          title="Plan"
          value={
            <>
              <span className="font-semibold">Netflix {plan.name}</span>{" "}
              <span className="text-gray-400">· {plan.resolution} · {plan.screens} screen{plan.screens > 1 ? "s" : ""}</span>
            </>
          }
          editLabel="Change"
          editTo={1}
        />
        {/* Account */}
        <ReviewRow title="Account" value={account.email} editLabel="Edit" editTo={2} />
        {/* Method */}
        <ReviewRow
          title="Payment"
          value={
            method ? (
              <div className="flex items-center gap-2">
                <MethodBadge method={method} size="sm" />
                <span>
                  {method.name}
                  {cardInfo ? <span className="text-gray-400"> · •••• {cardInfo.last4}</span> : null}
                </span>
              </div>
            ) : (
              "—"
            )
          }
          editLabel="Change"
          editTo={3}
        />
      </div>

      <div className="bg-[#1f1f1f] border border-white/10 rounded-xl p-5 mb-6">
        <div className="font-semibold mb-3">Cost breakdown</div>
        <div className="space-y-2 text-sm">
          <Row label="Subscription" value={formatIDR(subtotal)} />
          {discount > 0 && (
            <Row label={`Promo (${promo!.code})`} value={`− ${formatIDR(discount)}`} valueClass="text-green-400" />
          )}
          <Row label="VAT (PPN 11%)" value={formatIDR(ppn)} />
          <div className="border-t border-white/10 pt-2 mt-2 flex items-center justify-between font-bold text-lg">
            <span>Total today</span>
            <span>{formatIDR(total)}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>≈ {formatUSD((total / plan.priceIDR) * plan.priceUSD)}</span>
            <span>Renews monthly · cancel anytime</span>
          </div>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <label className="flex items-start gap-2.5 text-sm text-gray-300 select-none cursor-pointer">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="mt-1 accent-red-600"
          />
          <span>
            I agree to the{" "}
            <a href="#" className="text-white underline">Terms of Use</a> and acknowledge the{" "}
            <a href="#" className="text-white underline">Privacy Statement</a>. I authorize Netflix to charge my
            payment method monthly until I cancel.
          </span>
        </label>
        <label className="flex items-start gap-2.5 text-sm text-gray-400 select-none cursor-pointer">
          <input
            type="checkbox"
            checked={marketing}
            onChange={(e) => setMarketing(e.target.checked)}
            className="mt-1 accent-red-600"
          />
          <span>Send me Netflix updates and special offers (you can unsubscribe anytime).</span>
        </label>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={onBack} disabled={processing} className="px-6 py-3 rounded bg-white/10 hover:bg-white/20 disabled:opacity-50">
          Back
        </button>
        <button
          onClick={submit}
          disabled={!agree || processing}
          className="px-8 py-3 rounded bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed font-semibold inline-flex items-center gap-2"
        >
          {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
          {processing ? "Processing…" : `Confirm & Pay ${formatIDR(total)}`}
        </button>
      </div>

      {processing && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-8 flex flex-col items-center gap-4">
            <Loader2 className="w-12 h-12 text-red-500 animate-spin" />
            <div className="font-semibold">Securing your payment…</div>
            <div className="text-sm text-gray-400">Please don't close this tab.</div>
          </div>
        </div>
      )}
    </div>
  );
}

function ReviewRow({
  title,
  value,
  editLabel,
  editTo: _editTo,
}: {
  title: string;
  value: React.ReactNode;
  editLabel: string;
  editTo: number;
}) {
  return (
    <div className="bg-[#1f1f1f] border border-white/10 rounded-xl p-4 flex items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-wider text-gray-400 mb-0.5">{title}</div>
        <div className="text-sm truncate">{value}</div>
      </div>
      <button className="text-xs flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-300">
        <Pencil className="w-3.5 h-3.5" /> {editLabel}
      </button>
    </div>
  );
}

function Row({ label, value, valueClass = "" }: { label: string; value: React.ReactNode; valueClass?: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-300">{label}</span>
      <span className={valueClass || "text-white"}>{value}</span>
    </div>
  );
}
