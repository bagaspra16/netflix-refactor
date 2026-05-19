import { Receipt, ShieldCheck, Tag } from "lucide-react";
import { formatIDR, formatUSD, PPN_RATE, type Plan } from "../../data/plans";
import { getMethod } from "../../data/paymentMethods";

export function PlanSummaryCard({
  plan,
  methodId,
  promoDiscount,
  promoCode,
}: {
  plan: Plan;
  methodId?: string;
  promoDiscount: number; // IDR
  promoCode?: string;
}) {
  const subtotal = plan.priceIDR;
  const discounted = Math.max(0, subtotal - promoDiscount);
  const ppn = Math.round(discounted * PPN_RATE);
  const total = discounted + ppn;
  const method = methodId ? getMethod(methodId) : undefined;

  return (
    <aside className="bg-[#1f1f1f] border border-white/10 rounded-xl p-6 lg:sticky lg:top-24 self-start">
      <div className="flex items-center gap-2 mb-5">
        <Receipt className="w-5 h-5 text-red-500" />
        <h3 className="font-semibold text-lg">Order Summary</h3>
      </div>

      <div className={`rounded-lg p-4 mb-5 bg-gradient-to-br ${plan.accent} border border-white/5`}>
        <div className="text-xs uppercase tracking-wider opacity-80">{plan.resolutionLabel}</div>
        <div className="text-2xl font-bold">Netflix {plan.name}</div>
        <div className="text-sm opacity-80">{plan.resolution} • {plan.screens} screen{plan.screens > 1 ? "s" : ""}</div>
      </div>

      <div className="space-y-2.5 text-sm border-t border-white/10 pt-4">
        <Row label={`Monthly subscription`} value={formatIDR(subtotal)} />
        {promoDiscount > 0 && (
          <Row
            label={
              <span className="flex items-center gap-1.5 text-green-400">
                <Tag className="w-3.5 h-3.5" /> Promo ({promoCode})
              </span>
            }
            value={`− ${formatIDR(promoDiscount)}`}
            valueClass="text-green-400"
          />
        )}
        <Row label="VAT (PPN 11%)" value={formatIDR(ppn)} />
        {method && <Row label="Payment method" value={method.name} valueClass="text-white" />}
      </div>

      <div className="border-t border-white/10 mt-4 pt-4 space-y-1">
        <div className="flex items-center justify-between text-lg font-bold">
          <span>Total today</span>
          <span>{formatIDR(total)}</span>
        </div>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>≈ {formatUSD((total / plan.priceIDR) * plan.priceUSD)}</span>
          <span>billed monthly</span>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-2 text-xs text-gray-400 bg-black/30 rounded p-3">
        <ShieldCheck className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
        <p>Secured with 256-bit TLS encryption. Cancel anytime, no fees.</p>
      </div>
    </aside>
  );
}

function Row({
  label,
  value,
  valueClass = "",
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  valueClass?: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-300">{label}</span>
      <span className={valueClass || "text-white"}>{value}</span>
    </div>
  );
}
