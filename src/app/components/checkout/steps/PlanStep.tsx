import { Link } from "react-router-dom";
import { Check, Pencil } from "lucide-react";
import { formatIDR, type Plan } from "../../../data/plans";

export function PlanStep({ plan, onContinue }: { plan: Plan; onContinue: () => void }) {
  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold mb-2">Confirm your plan</h2>
      <p className="text-gray-400 mb-8">You can change or cancel your plan anytime. No commitment.</p>

      <div className={`rounded-xl border border-white/10 bg-gradient-to-br ${plan.accent} bg-[#1a1a1a] p-6 mb-6`}>
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <div className="text-xs uppercase tracking-wider text-gray-300 mb-1">{plan.resolutionLabel}</div>
            <div className="text-2xl font-bold">Netflix {plan.name}</div>
            <div className="text-sm text-gray-300 mt-1">{plan.tagline}</div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{formatIDR(plan.priceIDR)}</div>
            <div className="text-sm text-gray-400">/ month</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {[
            `Video quality: ${plan.resolution}`,
            `${plan.screens} simultaneous screen${plan.screens > 1 ? "s" : ""}`,
            `Downloads on ${plan.downloads} device${plan.downloads > 1 ? "s" : ""}`,
            `${plan.profiles} profile${plan.profiles > 1 ? "s" : ""}`,
            plan.spatialAudio ? "Spatial audio" : "Stereo audio",
            "Ad-free streaming",
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-2 text-gray-200">
              <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
              <span>{f}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/pricing"
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-white/10 hover:bg-white/20 text-sm transition-colors"
        >
          <Pencil className="w-4 h-4" /> Change plan
        </Link>
        <button
          onClick={onContinue}
          className="px-8 py-3 rounded bg-red-600 hover:bg-red-700 font-semibold transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
