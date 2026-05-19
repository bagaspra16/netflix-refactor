import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Building2,
  CreditCard,
  Download,
  Pencil,
  Plus,
  Receipt,
  Settings as SettingsIcon,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { formatIDR } from "../data/plans";

type Tab = "plan" | "methods" | "history" | "settings";

const SAVED_METHODS = [
  { id: "1", brand: "Visa", last4: "4242", expires: "12/27", default: true },
  { id: "2", brand: "GoPay", last4: "8910", expires: "—", default: false },
  { id: "3", brand: "BCA VA", last4: "1122", expires: "—", default: false },
];

const INVOICES = [
  { id: "INV-2026-05", date: "01 May 2026", plan: "Standard", amount: 133200, status: "Paid" },
  { id: "INV-2026-04", date: "01 Apr 2026", plan: "Standard", amount: 133200, status: "Paid" },
  { id: "INV-2026-03", date: "01 Mar 2026", plan: "Standard", amount: 133200, status: "Paid" },
  { id: "INV-2026-02", date: "01 Feb 2026", plan: "Basic", amount: 72150, status: "Paid" },
  { id: "INV-2026-01", date: "01 Jan 2026", plan: "Basic", amount: 72150, status: "Refunded" },
];

export function BillingPage() {
  const [tab, setTab] = useState<Tab>("plan");
  const [cancelOpen, setCancelOpen] = useState(false);
  const [methods, setMethods] = useState(SAVED_METHODS);

  const setDefault = (id: string) =>
    setMethods((arr) => arr.map((m) => ({ ...m, default: m.id === id })));
  const remove = (id: string) =>
    setMethods((arr) => arr.filter((m) => m.id !== id));

  return (
    <div className="min-h-screen bg-[#141414] text-white pt-24 px-6 md:px-12 pb-16">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold">Account & Billing</h1>
          <Link to="/profile" className="text-sm text-gray-400 hover:text-white">
            Back to profile
          </Link>
        </div>
        <p className="text-gray-400 mb-8">Manage your plan, payment methods, and invoices.</p>

        <div className="flex gap-4 mb-8 border-b border-white/10 overflow-x-auto">
          {[
            { id: "plan", label: "Plan", icon: Star },
            { id: "methods", label: "Payment Methods", icon: CreditCard },
            { id: "history", label: "Billing History", icon: Receipt },
            { id: "settings", label: "Settings", icon: SettingsIcon },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id as Tab)}
                className={`px-5 py-3 transition-colors whitespace-nowrap ${
                  active ? "border-b-2 border-red-600 text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4" /> {t.label}
                </div>
              </button>
            );
          })}
        </div>

        {tab === "plan" && (
          <div className="grid md:grid-cols-[1fr_1fr] gap-5">
            <div className="bg-gradient-to-br from-red-500/20 to-orange-500/10 border border-white/10 rounded-xl p-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-gray-300 mb-2">
                <Star className="w-4 h-4 text-yellow-400" /> Current Plan
              </div>
              <h2 className="text-2xl font-bold mb-1">Netflix Standard</h2>
              <p className="text-gray-300 text-sm mb-4">1080p · 2 simultaneous screens · 2 download devices</p>
              <div className="text-3xl font-bold mb-1">{formatIDR(120000)}<span className="text-base font-normal text-gray-400"> / month</span></div>
              <div className="text-sm text-gray-400 mb-5">Next billing date: 01 June 2026</div>
              <div className="flex flex-wrap gap-2">
                <Link to="/pricing" className="px-4 py-2 rounded bg-white text-black hover:bg-white/90 text-sm font-semibold">Change plan</Link>
                <button
                  onClick={() => setCancelOpen(true)}
                  className="px-4 py-2 rounded bg-white/10 hover:bg-white/20 text-sm font-medium inline-flex items-center gap-1.5"
                >
                  Cancel membership
                </button>
              </div>
            </div>

            <div className="bg-[#1f1f1f] border border-white/10 rounded-xl p-6">
              <div className="font-semibold mb-4">This billing cycle</div>
              <div className="space-y-3 text-sm">
                <Row label="Subscription" value={formatIDR(120000)} />
                <Row label="VAT (11%)" value={formatIDR(13200)} />
                <div className="border-t border-white/10 my-2" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{formatIDR(133200)}</span>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2 text-xs">
                <Stat label="Hours watched" value="48h" />
                <Stat label="Active profiles" value="3 / 5" />
                <Stat label="Devices" value="4 signed in" />
                <Stat label="Member since" value="Jan 2024" />
              </div>
            </div>
          </div>
        )}

        {tab === "methods" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Saved payment methods</h2>
              <Link
                to="/checkout"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-sm font-semibold"
              >
                <Plus className="w-4 h-4" /> Add method
              </Link>
            </div>
            <div className="space-y-3">
              {methods.map((m) => (
                <div
                  key={m.id}
                  className="bg-[#1f1f1f] border border-white/10 rounded-xl p-4 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-700 flex items-center justify-center font-bold text-sm">
                    {m.brand.slice(0, 4)}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold flex items-center gap-2">
                      {m.brand} •••• {m.last4}
                      {m.default && (
                        <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-green-500/20 text-green-300">
                          Default
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-400">Expires {m.expires}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!m.default && (
                      <button
                        onClick={() => setDefault(m.id)}
                        className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-xs"
                      >
                        Set default
                      </button>
                    )}
                    <button className="p-2 rounded hover:bg-white/10">
                      <Pencil className="w-4 h-4 text-gray-300" />
                    </button>
                    <button
                      onClick={() => remove(m.id)}
                      className="p-2 rounded hover:bg-white/10 text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-gray-400 bg-black/30 rounded p-3">
              <Building2 className="w-4 h-4 text-gray-400" />
              Card data is tokenized and stored by our PCI-DSS Level 1 payment partner.
            </div>
          </div>
        )}

        {tab === "history" && (
          <div className="bg-[#1f1f1f] border border-white/10 rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-gray-400">
                  <th className="p-4 font-medium">Invoice</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Plan</th>
                  <th className="p-4 font-medium">Amount</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium" />
                </tr>
              </thead>
              <tbody>
                {INVOICES.map((inv) => (
                  <tr key={inv.id} className="border-b border-white/5 last:border-b-0 hover:bg-white/5 transition-colors">
                    <td className="p-4 font-mono text-xs">{inv.id}</td>
                    <td className="p-4">{inv.date}</td>
                    <td className="p-4">{inv.plan}</td>
                    <td className="p-4 font-medium">{formatIDR(inv.amount)}</td>
                    <td className="p-4">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          inv.status === "Paid"
                            ? "bg-green-500/20 text-green-300"
                            : inv.status === "Refunded"
                            ? "bg-yellow-500/20 text-yellow-300"
                            : "bg-red-500/20 text-red-300"
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button className="inline-flex items-center gap-1.5 text-xs text-gray-300 hover:text-white">
                        <Download className="w-3.5 h-3.5" /> PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "settings" && (
          <div className="bg-[#1f1f1f] border border-white/10 rounded-xl p-6 max-w-2xl">
            <h2 className="text-xl font-semibold mb-5">Billing preferences</h2>
            <div className="space-y-4">
              <Field label="Billing email" defaultValue="john.doe@email.com" />
              <Field label="Billing name" defaultValue="John Doe" />
              <Field label="Tax ID (NPWP, optional)" defaultValue="" placeholder="00.000.000.0-000.000" />
              <Field label="Billing day of month" defaultValue="1" />
              <label className="flex items-center justify-between gap-3 text-sm border-t border-white/10 pt-4">
                <span>Auto-renew subscription</span>
                <input type="checkbox" defaultChecked className="accent-red-600 w-5 h-5" />
              </label>
              <label className="flex items-center justify-between gap-3 text-sm">
                <span>Email me before renewal</span>
                <input type="checkbox" defaultChecked className="accent-red-600 w-5 h-5" />
              </label>
            </div>
            <button className="mt-6 px-6 py-2.5 rounded bg-red-600 hover:bg-red-700 font-semibold">
              Save changes
            </button>
          </div>
        )}
      </div>

      {cancelOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur flex items-center justify-center p-4">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setCancelOpen(false)}
              className="absolute top-3 right-3 p-1.5 rounded hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
              </div>
              <h3 className="text-lg font-bold">Cancel your membership?</h3>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              You'll lose access to Netflix on <span className="text-white">31 May 2026</span> after your current
              cycle ends. We'll keep your viewing history and preferences for 10 months, so you can pick up where
              you left off if you come back.
            </p>
            <ul className="text-sm text-gray-400 list-disc list-inside mb-5 space-y-1">
              <li>No early termination fee</li>
              <li>Auto-renew turns off immediately</li>
              <li>You can reactivate anytime</li>
            </ul>
            <div className="flex gap-2">
              <button
                onClick={() => setCancelOpen(false)}
                className="flex-1 py-3 rounded bg-white text-black hover:bg-white/90 font-semibold"
              >
                Keep my plan
              </button>
              <button
                onClick={() => setCancelOpen(false)}
                className="flex-1 py-3 rounded bg-white/10 hover:bg-white/20 text-red-400 font-medium"
              >
                Confirm cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-400">{label}</span>
      <span className="text-white">{value}</span>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-black/30 rounded p-2.5">
      <div className="text-[10px] uppercase tracking-wider text-gray-400">{label}</div>
      <div className="font-semibold">{value}</div>
    </div>
  );
}

function Field({
  label,
  defaultValue,
  placeholder,
}: {
  label: string;
  defaultValue?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-sm text-gray-300 mb-1.5 block">{label}</label>
      <input
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 focus:border-white/40 outline-none"
      />
    </div>
  );
}
