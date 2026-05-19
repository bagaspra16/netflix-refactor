import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, ChevronDown, Minus, Sparkles } from "lucide-react";
import { PLANS, formatIDR, formatUSD, type Plan } from "../data/plans";

const FAQS = [
  {
    q: "What is Netflix?",
    a: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.",
  },
  {
    q: "How much does Netflix cost?",
    a: "Watch Netflix on your smartphone, tablet, smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from Rp 54.000 to Rp 186.000 a month. No extra costs, no contracts.",
  },
  {
    q: "Where can I watch?",
    a: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app.",
  },
  {
    q: "How do I cancel?",
    a: "Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees — start or stop your account anytime.",
  },
  {
    q: "What can I watch on Netflix?",
    a: "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.",
  },
  {
    q: "Is Netflix good for kids?",
    a: "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space.",
  },
];

function PlanCard({ plan, currency, onPick }: { plan: Plan; currency: "IDR" | "USD"; onPick: () => void }) {
  return (
    <div
      className={`relative rounded-2xl border ${
        plan.popular ? "border-red-500/60" : "border-white/10"
      } bg-gradient-to-br ${plan.accent} bg-[#1a1a1a] p-6 flex flex-col transition-transform hover:-translate-y-1`}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-semibold flex items-center gap-1 shadow-lg">
          <Sparkles className="w-3 h-3" /> Most Popular
        </div>
      )}
      <div className="text-xs uppercase tracking-wider text-gray-300 mb-2">{plan.resolutionLabel}</div>
      <div className="text-2xl font-bold mb-1">{plan.name}</div>
      <div className="text-sm text-gray-400 mb-5 min-h-[40px]">{plan.tagline}</div>

      <div className="mb-6">
        <div className="text-3xl font-bold">
          {currency === "IDR" ? formatIDR(plan.priceIDR) : formatUSD(plan.priceUSD)}
        </div>
        <div className="text-sm text-gray-400">per month</div>
      </div>

      <ul className="space-y-2.5 text-sm mb-7 flex-1">
        <li className="flex items-center gap-2">
          <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
          <span>Video quality: <span className="font-medium">{plan.resolution}</span></span>
        </li>
        <li className="flex items-center gap-2">
          <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
          <span>{plan.screens} simultaneous {plan.screens === 1 ? "screen" : "screens"}</span>
        </li>
        <li className="flex items-center gap-2">
          <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
          <span>Downloads on {plan.downloads} {plan.downloads === 1 ? "device" : "devices"}</span>
        </li>
        <li className="flex items-center gap-2">
          {plan.spatialAudio ? (
            <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
          ) : (
            <Minus className="w-4 h-4 text-gray-500 flex-shrink-0" />
          )}
          <span className={plan.spatialAudio ? "" : "text-gray-500"}>Spatial audio</span>
        </li>
        <li className="flex items-center gap-2">
          <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
          <span>Ad-free streaming</span>
        </li>
      </ul>

      <button
        onClick={onPick}
        className={`w-full py-3 rounded font-semibold transition-colors ${
          plan.popular
            ? "bg-red-600 hover:bg-red-700 text-white"
            : "bg-white/10 hover:bg-white/20 text-white"
        }`}
      >
        Choose {plan.name}
      </button>
    </div>
  );
}

export function PricingPage() {
  const navigate = useNavigate();
  const [currency, setCurrency] = useState<"IDR" | "USD">("IDR");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#141414] text-white pt-24 pb-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="bg-gradient-to-r from-red-600/20 to-purple-600/20 border border-white/10 rounded-2xl p-10 mb-12 text-center">
          <div className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs uppercase tracking-wider mb-4">
            Plans & Pricing
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Choose the plan that's right for you</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-6">
            Switch plans or cancel anytime. All plans include unlimited movies & TV shows.
          </p>

          <div className="inline-flex items-center bg-black/40 border border-white/10 rounded-full p-1">
            {(["IDR", "USD"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                className={`px-5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  currency === c ? "bg-white text-black" : "text-gray-300 hover:text-white"
                }`}
              >
                {c === "IDR" ? "Rupiah (IDR)" : "US Dollar (USD)"}
              </button>
            ))}
          </div>
        </div>

        {/* Plan grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {PLANS.map((p) => (
            <PlanCard
              key={p.id}
              plan={p}
              currency={currency}
              onPick={() => navigate(`/checkout?plan=${p.id}`)}
            />
          ))}
        </div>

        {/* Comparison table */}
        <h2 className="text-2xl font-bold mb-6">Compare plans</h2>
        <div className="overflow-x-auto bg-[#1f1f1f] border border-white/10 rounded-xl">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="p-4 font-medium text-gray-300">Features</th>
                {PLANS.map((p) => (
                  <th key={p.id} className="p-4 font-medium">
                    {p.name}
                    {p.popular && <span className="ml-2 text-xs text-red-400">★ Popular</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: "Monthly price", get: (p: Plan) => (currency === "IDR" ? formatIDR(p.priceIDR) : formatUSD(p.priceUSD)) },
                { label: "Video quality", get: (p: Plan) => `${p.resolutionLabel} (${p.resolution})` },
                { label: "Resolution", get: (p: Plan) => p.resolution },
                { label: "Simultaneous screens", get: (p: Plan) => `${p.screens}` },
                { label: "Downloadable devices", get: (p: Plan) => `${p.downloads}` },
                { label: "Profiles", get: (p: Plan) => `${p.profiles}` },
                { label: "Spatial audio", get: (p: Plan) => (p.spatialAudio ? "✓" : "—") },
                { label: "Ads", get: (p: Plan) => (p.ads ? "Yes" : "No ads") },
              ].map((row, idx) => (
                <tr key={idx} className="border-b border-white/5 last:border-b-0">
                  <td className="p-4 text-gray-300">{row.label}</td>
                  {PLANS.map((p) => (
                    <td key={p.id} className="p-4 text-white">
                      {row.get(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Trust strip */}
        <div className="grid md:grid-cols-3 gap-4 mt-12">
          {[
            { title: "Cancel anytime", body: "Easily cancel online in two clicks. No fees, no commitments." },
            { title: "Watch anywhere", body: "Phone, tablet, laptop, TV — your queue follows you." },
            { title: "Always something new", body: "Originals, blockbusters, anime, documentaries — added weekly." },
          ].map((t) => (
            <div key={t.title} className="bg-[#1f1f1f] border border-white/10 rounded-xl p-6">
              <div className="text-lg font-semibold mb-1">{t.title}</div>
              <div className="text-gray-400 text-sm">{t.body}</div>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <h2 className="text-2xl font-bold mt-16 mb-6">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {FAQS.map((f, i) => (
            <div key={i} className="bg-[#1f1f1f] border border-white/10 rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full p-5 flex items-center justify-between text-left hover:bg-[#2a2a2a] transition-colors"
              >
                <span className="font-medium">{f.q}</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                />
              </button>
              {openFaq === i && (
                <div className="px-5 pb-5 text-gray-300 leading-relaxed border-t border-white/5 pt-4">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <p className="text-gray-400 mb-4">Ready when you are.</p>
          <Link
            to="/checkout?plan=standard"
            className="inline-block px-8 py-4 rounded bg-red-600 hover:bg-red-700 font-semibold transition-colors"
          >
            Get Started — Standard Plan
          </Link>
        </div>
      </div>
    </div>
  );
}
