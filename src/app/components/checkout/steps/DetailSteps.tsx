import { useEffect, useMemo, useState } from "react";
import {
  Building2,
  Check,
  ChevronDown,
  Copy,
  Fingerprint,
  Gift,
  Globe2,
  Lock,
  QrCode,
  RefreshCw,
  Smartphone,
  Store,
  Tag,
  Wallet,
  X,
} from "lucide-react";
import { CardPreview, detectBrand } from "../CardPreview";
import { getMethod, type PaymentMethod } from "../../../data/paymentMethods";
import { formatIDR } from "../../../data/plans";

/* ------------------------------- shared bits ------------------------------ */

function StepHeader({
  icon,
  title,
  subtitle,
  method,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  method?: PaymentMethod;
}) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
          {icon}
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-bold">{title}</h2>
          {method && <div className="text-xs text-gray-400">via {method.name}</div>}
        </div>
      </div>
      <p className="text-gray-400 text-sm">{subtitle}</p>
    </div>
  );
}

function StepActions({
  onBack,
  onContinue,
  continueLabel = "Continue",
  disabled,
}: {
  onBack: () => void;
  onContinue: () => void;
  continueLabel?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center justify-between mt-6">
      <button onClick={onBack} className="px-6 py-3 rounded bg-white/10 hover:bg-white/20">
        Back
      </button>
      <button
        onClick={onContinue}
        disabled={disabled}
        className="px-8 py-3 rounded bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold inline-flex items-center gap-2"
      >
        <Lock className="w-4 h-4" /> {continueLabel}
      </button>
    </div>
  );
}

function Countdown({ minutes }: { minutes: number }) {
  const [seconds, setSeconds] = useState(minutes * 60);
  useEffect(() => {
    if (seconds <= 0) return;
    const t = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [seconds]);
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return (
    <span className="font-mono text-white tabular-nums">
      {String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
    </span>
  );
}

function CopyableCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard?.writeText(code).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
      className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-black/40 border border-white/10 hover:border-white/30 transition-colors group"
    >
      <span className="font-mono text-lg tracking-wider text-white truncate">{code}</span>
      <span
        className={`text-xs flex items-center gap-1.5 ${
          copied ? "text-green-400" : "text-gray-400 group-hover:text-white"
        }`}
      >
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? "Copied" : "Copy"}
      </span>
    </button>
  );
}

/* --------------------------------- Card ----------------------------------- */

export function CardDetailsStep({
  onBack,
  onContinue,
}: {
  onBack: () => void;
  onContinue: (info: { last4: string; brand: string }) => void;
}) {
  const [number, setNumber] = useState("");
  const [name, setName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [save, setSave] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const brand = detectBrand(number);
  const cleanNumber = number.replace(/\s/g, "");
  const isAmex = brand === "amex";
  const cvvLen = isAmex ? 4 : 3;
  const valid = cleanNumber.length >= 15 && /^\d{2}\/\d{2}$/.test(expiry) && cvv.length === cvvLen && name.length >= 2;

  const formatNumber = (raw: string) => {
    const d = raw.replace(/\D/g, "").slice(0, 19);
    return d.replace(/(.{4})/g, "$1 ").trim();
  };
  const formatExpiry = (raw: string) => {
    const d = raw.replace(/\D/g, "").slice(0, 4);
    if (d.length < 3) return d;
    return `${d.slice(0, 2)}/${d.slice(2)}`;
  };

  return (
    <div>
      <StepHeader
        icon={<Wallet className="w-5 h-5 text-indigo-400" />}
        title="Add your card details"
        subtitle="We support Visa, Mastercard, JCB, and American Express. Your details are encrypted end-to-end."
      />

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <CardPreview number={number} name={name} expiry={expiry} cvv={cvv} flipped={flipped} />
          <div className="flex items-center justify-center gap-3 mt-4 text-xs text-gray-400">
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">Visa</span>
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">Mastercard</span>
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">JCB</span>
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10">AMEX</span>
          </div>
        </div>

        <div className="space-y-4 bg-[#1f1f1f] border border-white/10 rounded-xl p-5">
          <div>
            <label className="text-sm text-gray-300 mb-1.5 block">Card number</label>
            <input
              inputMode="numeric"
              value={number}
              onChange={(e) => setNumber(formatNumber(e.target.value))}
              placeholder="1234 5678 9012 3456"
              className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 focus:border-white/40 outline-none font-mono tracking-wider"
            />
          </div>
          <div>
            <label className="text-sm text-gray-300 mb-1.5 block">Name on card</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value.toUpperCase())}
              placeholder="JANE DOE"
              className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 focus:border-white/40 outline-none tracking-wider"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-gray-300 mb-1.5 block">Expiry</label>
              <input
                inputMode="numeric"
                value={expiry}
                onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                placeholder="MM/YY"
                className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 focus:border-white/40 outline-none font-mono"
              />
            </div>
            <div>
              <label className="text-sm text-gray-300 mb-1.5 block">CVV{isAmex ? " (4-digit)" : ""}</label>
              <input
                inputMode="numeric"
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, cvvLen))}
                onFocus={() => setFlipped(true)}
                onBlur={() => setFlipped(false)}
                placeholder={isAmex ? "1234" : "123"}
                className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 focus:border-white/40 outline-none font-mono"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-300 select-none cursor-pointer">
            <input
              type="checkbox"
              checked={save}
              onChange={(e) => setSave(e.target.checked)}
              className="accent-red-600"
            />
            Save this card for future payments
          </label>
          <div className="text-xs text-gray-500 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> 256-bit TLS · 3D Secure 2.0 ready
          </div>
        </div>
      </div>

      <StepActions
        onBack={onBack}
        onContinue={() => onContinue({ last4: cleanNumber.slice(-4), brand })}
        disabled={!valid}
        continueLabel="Continue to Review"
      />
    </div>
  );
}

/* --------------------------------- QRIS ----------------------------------- */

export function QrisStep({ amount, onBack, onContinue }: { amount: number; onBack: () => void; onContinue: () => void }) {
  const [key, setKey] = useState(0); // bump to reset countdown
  return (
    <div>
      <StepHeader
        icon={<QrCode className="w-5 h-5 text-red-500" />}
        title="Pay with QRIS"
        subtitle="Open any QRIS-supported app and scan the code below. Works with GoPay, OVO, DANA, ShopeePay, LinkAja, and all major banking apps."
      />

      <div className="grid md:grid-cols-2 gap-6 items-start">
        <div className="bg-white rounded-xl p-6 flex flex-col items-center">
          <div className="flex items-center justify-between w-full mb-4 text-black">
            <div className="font-bold italic text-xl">
              <span className="text-red-600">QR</span>IS
            </div>
            <div className="text-xs font-mono">NMID: ID2026XX001122</div>
          </div>
          <div
            key={key}
            className="w-full aspect-square rounded-lg overflow-hidden relative"
            style={{
              backgroundImage:
                "repeating-conic-gradient(#000 0% 25%, #fff 0% 50%)",
              backgroundSize: "14px 14px",
            }}
          >
            <div className="absolute inset-3 bg-white" />
            <div
              className="absolute inset-3"
              style={{
                backgroundImage:
                  "repeating-conic-gradient(#000 0% 25%, #fff 0% 50%)",
                backgroundSize: "12px 12px",
                clipPath:
                  "polygon(0 0,100% 0,100% 100%,0 100%,0 0,15% 15%,15% 85%,85% 85%,85% 15%,15% 15%)",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded bg-red-600 flex items-center justify-center text-white font-bold text-xs">
                N
              </div>
            </div>
          </div>
          <div className="text-black mt-3 text-sm font-semibold">Netflix Indonesia</div>
          <div className="text-black/70 text-xs">Merchant ID · 936009122334</div>
          <div className="text-black mt-2 font-bold">{formatIDR(amount)}</div>
        </div>

        <div className="space-y-4">
          <div className="bg-[#1f1f1f] border border-white/10 rounded-xl p-5">
            <div className="text-sm text-gray-400 mb-1">QR expires in</div>
            <div className="text-3xl font-bold">
              <Countdown key={key} minutes={15} />
            </div>
            <button
              onClick={() => setKey((k) => k + 1)}
              className="mt-3 inline-flex items-center gap-2 text-sm text-red-400 hover:text-red-300"
            >
              <RefreshCw className="w-4 h-4" /> Refresh QR code
            </button>
          </div>

          <div className="bg-[#1f1f1f] border border-white/10 rounded-xl p-5">
            <div className="font-semibold mb-3">How to pay</div>
            <ol className="space-y-2 text-sm text-gray-300 list-decimal list-inside">
              <li>Open your QRIS-supported app (GoPay / OVO / DANA / m-Banking).</li>
              <li>Tap "Scan QR" and point your camera at the code.</li>
              <li>Confirm merchant <span className="text-white">"Netflix Indonesia"</span> and amount.</li>
              <li>Enter your app PIN or biometric to complete payment.</li>
            </ol>
          </div>

          <div className="flex items-center gap-2 text-sm text-yellow-400 bg-yellow-400/10 border border-yellow-400/30 rounded-lg p-3">
            <RefreshCw className="w-4 h-4 animate-spin" /> Waiting for payment confirmation…
          </div>
        </div>
      </div>

      <StepActions onBack={onBack} onContinue={onContinue} continueLabel="I've completed payment" />
    </div>
  );
}

/* ------------------------------- E-Wallet -------------------------------- */

export function EwalletStep({
  method,
  onBack,
  onContinue,
}: {
  method: PaymentMethod;
  onBack: () => void;
  onContinue: () => void;
}) {
  const [phone, setPhone] = useState("");
  const [modal, setModal] = useState(false);
  const valid = /^8\d{8,11}$/.test(phone);

  return (
    <div>
      <StepHeader
        icon={<Smartphone className="w-5 h-5 text-cyan-400" />}
        title={`Pay with ${method.name}`}
        subtitle={`Enter the phone number registered to your ${method.name} account. We'll send a push notification to confirm.`}
        method={method}
      />

      <div className="bg-[#1f1f1f] border border-white/10 rounded-xl p-6 max-w-lg">
        <label className="text-sm text-gray-300 mb-1.5 block">Phone number</label>
        <div className="flex items-stretch rounded-lg overflow-hidden border border-white/10 bg-black/40 focus-within:border-white/40 transition-colors">
          <div className="px-3 flex items-center bg-white/5 text-gray-300 font-mono border-r border-white/10">
            +62
          </div>
          <input
            inputMode="numeric"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 12))}
            placeholder="81234567890"
            className="flex-1 px-3 py-3 bg-transparent outline-none font-mono"
          />
        </div>
        <p className="text-xs text-gray-500 mt-2">Format: 8XX (no leading zero).</p>

        <button
          onClick={() => valid && setModal(true)}
          disabled={!valid}
          className="w-full mt-5 py-3 rounded bg-red-600 hover:bg-red-700 disabled:opacity-50 font-semibold"
        >
          Send payment request
        </button>

        <div className="mt-5 grid grid-cols-2 gap-2 text-xs text-gray-400">
          {[
            { k: "Fee", v: "Rp 0" },
            { k: "Max single tx", v: "Rp 20.000.000" },
            { k: "Settles in", v: "Instant" },
            { k: "Refundable", v: "Yes, 1–3 days" },
          ].map((r) => (
            <div key={r.k} className="flex justify-between bg-black/30 rounded p-2">
              <span>{r.k}</span>
              <span className="text-white">{r.v}</span>
            </div>
          ))}
        </div>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur flex items-center justify-center p-4">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setModal(false)}
              className="absolute top-3 right-3 p-1.5 rounded hover:bg-white/10"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-lg ${method.badgeClass} flex items-center justify-center font-bold`}>
                {method.badge}
              </div>
              <div>
                <div className="font-semibold">Open your {method.name} app</div>
                <div className="text-xs text-gray-400">A push notification was sent to +62 {phone}</div>
              </div>
            </div>
            <div className="bg-black/40 rounded-lg p-4 mb-4 text-sm">
              <div className="flex justify-between mb-1.5">
                <span className="text-gray-400">Merchant</span>
                <span>Netflix Indonesia</span>
              </div>
              <div className="flex justify-between mb-1.5">
                <span className="text-gray-400">Reference</span>
                <span className="font-mono">NFX-{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span className="text-gray-300">Amount</span>
                <span className="text-white">Mocked</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-5">
              Open your <span className="text-white">{method.name}</span> app, tap the notification, and confirm
              with your PIN to complete payment.
            </p>
            <button
              onClick={onContinue}
              className="w-full py-3 rounded bg-red-600 hover:bg-red-700 font-semibold"
            >
              I've confirmed in {method.name}
            </button>
          </div>
        </div>
      )}

      <StepActions onBack={onBack} onContinue={onContinue} disabled={!valid} continueLabel="Continue to Review" />
    </div>
  );
}

/* --------------------------- Virtual Account ----------------------------- */

export function VirtualAccountStep({
  method,
  onBack,
  onContinue,
}: {
  method: PaymentMethod;
  onBack: () => void;
  onContinue: () => void;
}) {
  const [openInstr, setOpenInstr] = useState<string | null>("mobile");
  const vaNumber = useMemo(() => {
    const prefix: Record<string, string> = {
      va_bca: "012",
      va_mandiri: "8821",
      va_bni: "9885",
      va_bri: "26215",
      va_permata: "8625",
      va_cimb: "7711",
    };
    return `${prefix[method.id] ?? "999"}${Math.floor(Math.random() * 1e10)
      .toString()
      .padStart(10, "0")}`;
  }, [method.id]);

  const instructions: Record<string, string[]> = {
    mobile: [
      `Open your ${method.name.replace(" Virtual Account", "")} mobile banking app.`,
      "Tap Transfer → Virtual Account.",
      "Paste the VA number above and verify the recipient is 'Netflix Indonesia'.",
      "Enter your m-PIN to complete the transfer.",
    ],
    atm: [
      "Insert your debit card and enter PIN.",
      "Select Transfer → Virtual Account.",
      "Enter the VA number above.",
      "Confirm the amount and recipient, then press Yes.",
    ],
    ibanking: [
      "Sign in to internet banking.",
      "Choose Transfer → Virtual Account.",
      "Enter the VA number and confirm recipient.",
      "Authorize with token / OTP.",
    ],
  };

  return (
    <div>
      <StepHeader
        icon={<Building2 className="w-5 h-5 text-blue-400" />}
        title={`Pay via ${method.name}`}
        subtitle="Transfer to the unique Virtual Account number below. Payment is detected automatically and your subscription activates instantly."
        method={method}
      />

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-[#1f1f1f] border border-white/10 rounded-xl p-5">
            <div className="text-xs text-gray-400 mb-1">VA Number</div>
            <CopyableCode code={vaNumber} />
            <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
              <div>
                <div className="text-xs text-gray-400">Recipient</div>
                <div>Netflix Indonesia</div>
              </div>
              <div>
                <div className="text-xs text-gray-400">Expires in</div>
                <div className="font-mono">
                  <Countdown minutes={24 * 60} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#1f1f1f] border border-white/10 rounded-xl p-5 text-sm">
            <div className="font-semibold mb-2">After you transfer</div>
            <p className="text-gray-300">
              We detect payments within 30 seconds. You'll receive an email receipt and your account activates
              immediately. If something looks off, contact support with this reference.
            </p>
          </div>
        </div>

        <div className="bg-[#1f1f1f] border border-white/10 rounded-xl overflow-hidden">
          {[
            { id: "mobile", label: "Mobile Banking" },
            { id: "atm", label: "ATM" },
            { id: "ibanking", label: "Internet Banking" },
          ].map((tab) => (
            <div key={tab.id} className="border-b border-white/5 last:border-b-0">
              <button
                onClick={() => setOpenInstr(openInstr === tab.id ? null : tab.id)}
                className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <span className="font-medium">{tab.label}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    openInstr === tab.id ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openInstr === tab.id && (
                <ol className="px-5 pb-5 space-y-2 text-sm text-gray-300 list-decimal list-inside">
                  {instructions[tab.id].map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              )}
            </div>
          ))}
        </div>
      </div>

      <StepActions onBack={onBack} onContinue={onContinue} continueLabel="I've completed transfer" />
    </div>
  );
}

/* --------------------------------- Retail -------------------------------- */

export function RetailStep({
  method,
  onBack,
  onContinue,
}: {
  method: PaymentMethod;
  onBack: () => void;
  onContinue: () => void;
}) {
  const code = useMemo(
    () => `${method.id === "alfamart" ? "ALFA" : "INDO"}-${Math.floor(Math.random() * 1e9).toString().padStart(9, "0")}`,
    [method.id],
  );
  return (
    <div>
      <StepHeader
        icon={<Store className="w-5 h-5 text-orange-400" />}
        title={`Pay at ${method.name}`}
        subtitle={`Show the payment code below at any ${method.name} cashier. Your subscription activates within minutes after payment is confirmed.`}
        method={method}
      />

      <div className="bg-[#1f1f1f] border border-white/10 rounded-xl p-6 max-w-xl">
        <div className="text-xs text-gray-400 mb-1">Payment Code</div>
        <CopyableCode code={code} />

        <div className="grid grid-cols-2 gap-3 mt-5 text-sm">
          <div className="bg-black/30 rounded p-3">
            <div className="text-xs text-gray-400">Outlet</div>
            <div className="font-medium">{method.name}</div>
          </div>
          <div className="bg-black/30 rounded p-3">
            <div className="text-xs text-gray-400">Expires in</div>
            <div className="font-mono">
              <Countdown minutes={24 * 60} />
            </div>
          </div>
        </div>

        <div className="mt-5">
          <div className="font-semibold mb-2">At the cashier</div>
          <ol className="space-y-2 text-sm text-gray-300 list-decimal list-inside">
            <li>Tell the cashier: "Bayar Netflix via {method.name}".</li>
            <li>Show or read out the payment code above.</li>
            <li>Pay with cash or debit card.</li>
            <li>Keep the receipt — your subscription activates within 5 minutes.</li>
          </ol>
        </div>

        <a
          href="#"
          className="mt-5 inline-flex items-center gap-2 text-sm text-red-400 hover:text-red-300"
          onClick={(e) => e.preventDefault()}
        >
          <Globe2 className="w-4 h-4" /> Find nearest {method.name} outlet
        </a>
      </div>

      <StepActions onBack={onBack} onContinue={onContinue} continueLabel="I've paid at the outlet" />
    </div>
  );
}

/* --------------------------- Wallet (Apple/Google) ----------------------- */

export function WalletStep({
  method,
  amount,
  onBack,
  onContinue,
}: {
  method: PaymentMethod;
  amount: number;
  onBack: () => void;
  onContinue: () => void;
}) {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <StepHeader
        icon={<Fingerprint className="w-5 h-5 text-emerald-400" />}
        title={`Pay with ${method.name}`}
        subtitle={`Confirm payment using ${method.id === "apple_pay" ? "Face ID or Touch ID" : "your Google account biometrics"}.`}
        method={method}
      />

      <button
        onClick={() => setOpen(true)}
        className="w-full max-w-md py-4 rounded-lg bg-black text-white border border-white/20 hover:bg-white/5 flex items-center justify-center gap-2 font-semibold"
      >
        {method.id === "apple_pay" ? "Pay" : "G Pay"}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end md:items-center justify-center">
          <div className="bg-[#1a1a1a] border-t md:border border-white/10 rounded-t-2xl md:rounded-2xl w-full md:max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="font-bold text-lg">{method.name}</div>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded hover:bg-white/10">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-black/40 rounded-xl p-4 mb-5">
              <div className="flex items-center justify-between mb-2 text-sm">
                <span className="text-gray-400">Pay Netflix</span>
                <span className="font-semibold">{formatIDR(amount)}</span>
              </div>
              <div className="border-t border-white/10 my-3" />
              <div className="text-xs text-gray-400 mb-1">Card</div>
              <div className="flex items-center justify-between text-sm">
                <span>Visa •••• 4242</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 mb-5">
              <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center animate-pulse">
                <Fingerprint className="w-10 h-10 text-white/70" />
              </div>
              <div className="text-sm text-gray-300">
                {method.id === "apple_pay" ? "Double-click to confirm with Face ID" : "Hold to confirm with biometrics"}
              </div>
            </div>

            <button
              onClick={() => {
                setOpen(false);
                onContinue();
              }}
              className="w-full py-3 rounded bg-white text-black font-semibold hover:bg-white/90"
            >
              Confirm Payment
            </button>
          </div>
        </div>
      )}

      <StepActions onBack={onBack} onContinue={onContinue} continueLabel="Continue to Review" />
    </div>
  );
}

/* --------------------------------- PayPal -------------------------------- */

export function PaypalStep({ onBack, onContinue }: { onBack: () => void; onContinue: () => void }) {
  return (
    <div>
      <StepHeader
        icon={<div className="w-5 h-5 rounded bg-[#003087] text-white text-[10px] font-bold flex items-center justify-center">PP</div>}
        title="Pay with PayPal"
        subtitle="You'll be redirected to PayPal to sign in and approve this recurring payment. Cancel anytime from your PayPal dashboard."
        method={getMethod("paypal")}
      />

      <div className="bg-[#1f1f1f] border border-white/10 rounded-xl p-6 max-w-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-lg bg-[#003087] text-white font-bold flex items-center justify-center">
            PP
          </div>
          <div>
            <div className="font-semibold">Authorize Netflix billing</div>
            <div className="text-xs text-gray-400">Billing agreement · cancel from PayPal anytime</div>
          </div>
        </div>

        <ul className="space-y-2 text-sm text-gray-300 mb-5">
          <li className="flex gap-2"><Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" /> Buyer protection on every transaction</li>
          <li className="flex gap-2"><Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" /> Pay from balance, bank, or linked card</li>
          <li className="flex gap-2"><Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" /> Manage subscriptions in one place</li>
        </ul>

        <button
          onClick={onContinue}
          className="w-full py-3 rounded bg-[#FFC439] text-black font-bold hover:bg-[#f0b730]"
        >
          Continue to PayPal
        </button>
      </div>

      <StepActions onBack={onBack} onContinue={onContinue} continueLabel="I've approved in PayPal" />
    </div>
  );
}

/* ------------------------------- Gift Card ------------------------------- */

export function GiftCardStep({
  onBack,
  onContinue,
  onApplyPromo,
}: {
  onBack: () => void;
  onContinue: () => void;
  onApplyPromo: (code: string, discountIDR: number) => void;
}) {
  const [code, setCode] = useState("");
  const [redeemed, setRedeemed] = useState<{ code: string; balance: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const apply = () => {
    setError(null);
    const clean = code.replace(/[\s-]/g, "").toUpperCase();
    if (clean.length < 8) {
      setError("Please enter the full 16-digit code.");
      return;
    }
    // Mock: NETFLIX2026 → Rp 50.000 discount
    const validCodes: Record<string, number> = {
      NETFLIX2026: 50000,
      WELCOME10: 10000,
      FREEMONTH: 65000,
    };
    const discount = validCodes[clean] ?? 25000;
    setRedeemed({ code: clean, balance: discount });
    onApplyPromo(clean, discount);
  };

  return (
    <div>
      <StepHeader
        icon={<Gift className="w-5 h-5 text-pink-400" />}
        title="Redeem a gift card or promo code"
        subtitle="Enter your 16-digit Netflix gift code or promo code. The balance is applied to your subscription cost."
      />

      <div className="bg-[#1f1f1f] border border-white/10 rounded-xl p-6 max-w-xl">
        <label className="text-sm text-gray-300 mb-2 block">Gift card / Promo code</label>
        <div className="flex gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="e.g. NETFLIX2026"
            className="flex-1 px-4 py-3 rounded bg-black/40 border border-white/10 focus:border-white/40 outline-none font-mono tracking-wider"
          />
          <button
            onClick={apply}
            className="px-5 py-3 rounded bg-red-600 hover:bg-red-700 font-semibold"
          >
            Apply
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">Try <span className="font-mono">NETFLIX2026</span>, <span className="font-mono">WELCOME10</span>, or <span className="font-mono">FREEMONTH</span>.</p>

        {error && <div className="mt-3 text-sm text-red-400">{error}</div>}

        {redeemed && (
          <div className="mt-5 bg-green-500/10 border border-green-500/30 rounded-lg p-4 flex items-start gap-3">
            <Tag className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-semibold text-green-300">
                Code {redeemed.code} redeemed — {formatIDR(redeemed.balance)} off
              </div>
              <div className="text-xs text-green-300/70 mt-1">
                Applied to your order. See updated total in the summary.
              </div>
            </div>
          </div>
        )}
      </div>

      <StepActions onBack={onBack} onContinue={onContinue} disabled={!redeemed} continueLabel="Continue to Review" />
    </div>
  );
}
