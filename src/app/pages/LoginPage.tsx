import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Poster } from "../components/Poster";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 4) {
      setError("Your password must contain at least 4 characters.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => navigate("/"), 900);
  };

  return (
    <div className="min-h-screen w-full relative bg-black overflow-hidden">
      {/* Backdrop: branded fallback shows automatically if Unsplash fails. */}
      <Poster
        src="https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=1920&q=85"
        alt=""
        title="Netflix"
        priority
        className="absolute inset-0 w-full h-full"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/90 pointer-events-none" />

      <div className="relative">
      <header className="px-8 md:px-16 py-5">
        <Link to="/" className="text-red-600 text-4xl font-bold tracking-tight">
          NETFLIX
        </Link>
      </header>

      <div className="flex items-center justify-center px-4 pb-24">
        <div className="w-full max-w-[450px] bg-black/75 rounded-md px-8 md:px-16 py-12 mt-6 shadow-2xl">
          <h1 className="text-white text-3xl font-bold mb-7">Sign In</h1>

          {error && (
            <div className="mb-4 px-4 py-3 rounded bg-[#e87c03] text-black text-sm">
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder=" "
                id="login-email"
                className="peer w-full px-4 pt-6 pb-2 rounded bg-[#333] text-white outline-none focus:bg-[#454545] transition-colors"
              />
              <label
                htmlFor="login-email"
                className="absolute left-4 top-4 text-gray-400 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs"
              >
                Email or phone number
              </label>
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder=" "
                id="login-password"
                className="peer w-full px-4 pt-6 pb-2 pr-12 rounded bg-[#333] text-white outline-none focus:bg-[#454545] transition-colors"
              />
              <label
                htmlFor="login-password"
                className="absolute left-4 top-4 text-gray-400 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1.5 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 mt-4 rounded bg-red-600 hover:bg-red-700 disabled:opacity-70 text-white font-semibold transition-colors flex items-center justify-center gap-2"
            >
              {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
              {submitting ? "Signing In…" : "Sign In"}
            </button>

            <div className="flex items-center justify-between text-sm text-gray-400">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="accent-red-600"
                />
                Remember me
              </label>
              <a href="#" className="hover:underline">
                Need help?
              </a>
            </div>
          </form>

          <div className="my-6 flex items-center gap-3 text-gray-500 text-xs uppercase tracking-wide">
            <div className="flex-1 h-px bg-white/10" />
            Or continue with
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { name: "Google", color: "bg-white text-black", letter: "G" },
              { name: "Facebook", color: "bg-[#1877F2] text-white", letter: "f" },
              { name: "Apple", color: "bg-black text-white border border-white/20", letter: "" },
            ].map((p) => (
              <button
                key={p.name}
                type="button"
                className={`py-2.5 rounded ${p.color} text-sm font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2`}
              >
                <span className="font-bold">{p.letter}</span>
                <span className="hidden md:inline">{p.name}</span>
              </button>
            ))}
          </div>

          <p className="text-gray-400 mt-8 text-sm">
            New to Netflix?{" "}
            <Link to="/register" className="text-white hover:underline font-medium">
              Sign up now
            </Link>
            .
          </p>

          <p className="text-gray-500 mt-3 text-xs leading-relaxed">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.
          </p>
        </div>
      </div>
      </div>
    </div>
  );
}
