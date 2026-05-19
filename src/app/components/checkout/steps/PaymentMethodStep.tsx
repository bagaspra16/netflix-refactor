import { ChevronRight, ShieldCheck } from "lucide-react";
import { METHOD_GROUPS, PAYMENT_METHODS, type PaymentMethod } from "../../../data/paymentMethods";
import { MethodBadge } from "../MethodBadge";

export function PaymentMethodStep({
  selected,
  onBack,
  onSelect,
}: {
  selected?: string;
  onBack: () => void;
  onSelect: (m: PaymentMethod) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold mb-2">Choose how to pay</h2>
      <p className="text-gray-400 mb-2">
        Your payment is encrypted and processed securely. You can change methods anytime.
      </p>
      <div className="flex items-center gap-2 text-xs text-gray-400 mb-8">
        <ShieldCheck className="w-4 h-4 text-green-400" /> PCI-DSS Level 1 · 3D Secure 2.0 supported
      </div>

      {METHOD_GROUPS.map((g) => {
        const items = PAYMENT_METHODS.filter((m) => m.group === g.id);
        return (
          <div key={g.id} className="mb-6">
            <div className="text-xs uppercase tracking-wider text-gray-400 mb-2.5">{g.label}</div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {items.map((m) => {
                const active = selected === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => onSelect(m)}
                    className={`group p-4 rounded-lg border text-left flex items-center gap-3 transition-all ${
                      active
                        ? "border-red-500 bg-red-500/10"
                        : "border-white/10 bg-[#1f1f1f] hover:border-white/30 hover:bg-[#2a2a2a]"
                    }`}
                  >
                    <MethodBadge method={m} />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold truncate">{m.name}</div>
                      {m.description && (
                        <div className="text-xs text-gray-400 truncate">{m.description}</div>
                      )}
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 text-gray-500 group-hover:text-white transition-colors ${
                        active ? "text-red-400" : ""
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="flex items-center justify-between mt-2">
        <button onClick={onBack} className="px-6 py-3 rounded bg-white/10 hover:bg-white/20">
          Back
        </button>
      </div>
    </div>
  );
}
