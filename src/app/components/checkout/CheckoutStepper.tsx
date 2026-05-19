import { Check } from "lucide-react";

export const STEPS = [
  { id: 1, label: "Plan" },
  { id: 2, label: "Account" },
  { id: 3, label: "Payment Method" },
  { id: 4, label: "Details" },
  { id: 5, label: "Review" },
];

export function CheckoutStepper({ current }: { current: number }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-2 mb-2">
        {STEPS.map((s, idx) => {
          const done = current > s.id;
          const active = current === s.id;
          return (
            <div key={s.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-1.5 min-w-[64px]">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    done
                      ? "bg-green-500 text-black"
                      : active
                      ? "bg-red-600 text-white ring-4 ring-red-600/20"
                      : "bg-white/10 text-gray-400"
                  }`}
                >
                  {done ? <Check className="w-4 h-4" /> : s.id}
                </div>
                <div
                  className={`text-[11px] hidden md:block ${
                    active ? "text-white" : done ? "text-green-400" : "text-gray-400"
                  }`}
                >
                  {s.label}
                </div>
              </div>
              {idx < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-1 ${
                    done ? "bg-green-500" : "bg-white/10"
                  } transition-colors`}
                />
              )}
            </div>
          );
        })}
      </div>
      <div className="text-sm text-gray-400 md:hidden text-center">
        Step {current} of {STEPS.length}: {STEPS[current - 1]?.label}
      </div>
    </div>
  );
}
