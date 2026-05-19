import type { PaymentMethod } from "../../data/paymentMethods";
import { Apple } from "lucide-react";

export function MethodBadge({ method, size = "md" }: { method: PaymentMethod; size?: "sm" | "md" | "lg" }) {
  const dims =
    size === "lg" ? "h-12 px-3 text-base min-w-[80px]" : size === "sm" ? "h-7 px-2 text-[10px] min-w-[44px]" : "h-9 px-2.5 text-xs min-w-[56px]";
  // Apple Pay gets the Apple glyph
  if (method.id === "apple_pay") {
    return (
      <div className={`rounded ${dims} ${method.badgeClass} font-bold flex items-center justify-center gap-1`}>
        <Apple className={size === "lg" ? "w-5 h-5" : "w-4 h-4"} fill="currentColor" /> Pay
      </div>
    );
  }
  return (
    <div className={`rounded ${dims} ${method.badgeClass} font-bold tracking-tight flex items-center justify-center`}>
      {method.badge || method.name}
    </div>
  );
}
