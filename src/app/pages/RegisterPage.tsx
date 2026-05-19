import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, ChevronRight, Eye, EyeOff, Mail, ShieldCheck } from "lucide-react";

type Step = 1 | 2 | 3;

function strengthScore(pw: string): { score: number; label: string; color: string } {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  const labels = ["Too weak", "Weak", "Okay", "Good", "Strong"];
  const colors = ["bg-red-600", "bg-red-500", "bg-yellow-500", "bg-green-500", "bg-emerald-400"];
  return { score: s, label: labels[s], color: colors[s] };
}

export function RegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [name, setName] = useState("");
  const strength = useMemo(() => strengthScore(password), [password]);

  const StepBadge = ({ n, label, active, done }: { n: number; label: string; active: boolean; done: boolean }) => (
    <div className="flex items-center gap-3">
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
          done ? "bg-green-500 text-black" : active ? "bg-red-600 text-white" : "bg-white/10 text-gray-400"
        }`}
      >
        {done ? <Check className="w-4 h-4" /> : n}
      </div>
      <div className={`text-sm ${active ? "text-white" : "text-gray-400"}`}>{label}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <header className="px-8 md:px-16 py-5 border-b border-white/10 flex items-center justify-between">
        <Link to="/" className="text-red-600 text-3xl font-bold tracking-tight">
          NETFLIX
        </Link>
        <Link to="/login" className="text-white font-medium hover:underline">
          Sign In
        </Link>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-14">
        <div className="flex items-center justify-between gap-4 mb-12">
          <StepBadge n={1} label="Email" active={step === 1} done={step > 1} />
          <div className="flex-1 h-px bg-white/10" />
          <StepBadge n={2} label="Password" active={step === 2} done={step > 2} />
          <div className="flex-1 h-px bg-white/10" />
          <StepBadge n={3} label="Choose Plan" active={step === 3} done={false} />
        </div>

        {step === 1 && (
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 text-sm text-gray-300 mb-6">
              <Mail className="w-4 h-4 text-red-500" /> Step 1 of 3
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Unlimited movies, TV shows, and more.</h1>
            <p className="text-gray-300 text-lg mb-2">Starts at Rp 54.000. Cancel anytime.</p>
            <p className="text-gray-400 mb-10">
              Ready to watch? Enter your email to create or restart your membership.
            </p>

            <div className="flex flex-col md:flex-row gap-3 max-w-2xl mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="flex-1 px-5 py-4 rounded bg-black/40 border border-white/20 focus:border-white/60 outline-none transition-colors"
              />
              <button
                onClick={() => /^\S+@\S+\.\S+$/.test(email) && setStep(2)}
                disabled={!/^\S+@\S+\.\S+$/.test(email)}
                className="px-8 py-4 rounded bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                Get Started <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="max-w-xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 text-sm text-gray-300 mb-4">
              <ShieldCheck className="w-4 h-4 text-red-500" /> Step 2 of 3
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">Create a password to start your membership</h1>
            <p className="text-gray-400 mb-2">Just a few more steps and you're done!</p>
            <p className="text-gray-400 mb-8">We hate paperwork, too.</p>

            <div className="space-y-4 bg-[#1f1f1f] border border-white/10 rounded-lg p-6">
              <div>
                <label className="text-sm text-gray-300 mb-1.5 block">Your name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 focus:border-white/40 outline-none"
                />
              </div>
              <div>
                <label className="text-sm text-gray-300 mb-1.5 block">Email</label>
                <input
                  value={email}
                  disabled
                  className="w-full px-4 py-3 rounded bg-black/20 border border-white/5 text-gray-500"
                />
              </div>
              <div>
                <label className="text-sm text-gray-300 mb-1.5 block">Add a password</label>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    className="w-full px-4 py-3 pr-12 rounded bg-black/40 border border-white/10 focus:border-white/40 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <div className="mt-2">
                  <div className="flex gap-1 mb-1.5">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`flex-1 h-1 rounded-full transition-colors ${
                          i < strength.score ? strength.color : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="text-xs text-gray-400">
                    Strength: <span className="text-white">{strength.label}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3 rounded bg-white/10 hover:bg-white/20 font-medium transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => password.length >= 8 && name && setStep(3)}
                disabled={password.length < 8 || !name}
                className="flex-1 px-6 py-3 rounded bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold flex items-center justify-center gap-2"
              >
                Continue <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="max-w-xl mx-auto text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center mb-6">
              <Check className="w-10 h-10 text-green-400" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">Welcome to Netflix, {name || "friend"}!</h1>
            <p className="text-gray-400 mb-8">
              Your account is ready. Pick a plan that fits your viewing habits — you can change or cancel anytime.
            </p>
            <button
              onClick={() => navigate("/pricing?from=register")}
              className="px-8 py-4 rounded bg-red-600 hover:bg-red-700 font-semibold inline-flex items-center gap-2"
            >
              Choose Your Plan <ChevronRight className="w-5 h-5" />
            </button>
            <p className="text-sm text-gray-500 mt-6">
              Already chose? <Link to="/checkout" className="text-white hover:underline">Continue to checkout</Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
