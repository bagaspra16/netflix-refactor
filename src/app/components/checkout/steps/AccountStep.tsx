import { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

export type Account = { email: string; password: string };

export function AccountStep({
  initial,
  onBack,
  onContinue,
}: {
  initial: Account;
  onBack: () => void;
  onContinue: (a: Account) => void;
}) {
  const [email, setEmail] = useState(initial.email);
  const [password, setPassword] = useState(initial.password);
  const [show, setShow] = useState(false);
  const valid = /^\S+@\S+\.\S+$/.test(email) && password.length >= 6;

  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold mb-2">Create your account</h2>
      <p className="text-gray-400 mb-8">
        We'll use this to send your receipt and let you sign in across devices.
      </p>

      <div className="space-y-4 bg-[#1f1f1f] border border-white/10 rounded-xl p-6 mb-6">
        <div>
          <label className="text-sm text-gray-300 mb-1.5 flex items-center gap-2">
            <Mail className="w-4 h-4 text-gray-400" /> Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 focus:border-white/40 outline-none"
          />
        </div>
        <div>
          <label className="text-sm text-gray-300 mb-1.5 flex items-center gap-2">
            <Lock className="w-4 h-4 text-gray-400" /> Password
          </label>
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 characters"
              className="w-full px-4 py-3 pr-12 rounded bg-black/40 border border-white/10 focus:border-white/40 outline-none"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>
        <label className="flex items-start gap-2 text-sm text-gray-400 select-none cursor-pointer">
          <input type="checkbox" defaultChecked className="mt-1 accent-red-600" />
          <span>
            Please do not email me Netflix special offers. (You can change this later in account settings.)
          </span>
        </label>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={onBack} className="px-6 py-3 rounded bg-white/10 hover:bg-white/20">
          Back
        </button>
        <button
          onClick={() => valid && onContinue({ email, password })}
          disabled={!valid}
          className="px-8 py-3 rounded bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
