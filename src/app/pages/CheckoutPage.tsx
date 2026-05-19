import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { CheckoutStepper } from "../components/checkout/CheckoutStepper";
import { PlanSummaryCard } from "../components/checkout/PlanSummaryCard";
import { PlanStep } from "../components/checkout/steps/PlanStep";
import { AccountStep, type Account } from "../components/checkout/steps/AccountStep";
import { PaymentMethodStep } from "../components/checkout/steps/PaymentMethodStep";
import {
  CardDetailsStep,
  EwalletStep,
  GiftCardStep,
  PaypalStep,
  QrisStep,
  RetailStep,
  VirtualAccountStep,
  WalletStep,
} from "../components/checkout/steps/DetailSteps";
import { ReviewStep } from "../components/checkout/steps/ReviewStep";
import { getPlan, PPN_RATE } from "../data/plans";
import { getMethod, type PaymentMethod } from "../data/paymentMethods";

export function CheckoutPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const planFromQuery = params.get("plan");
  const plan = useMemo(() => getPlan(planFromQuery), [planFromQuery]);

  const [step, setStep] = useState(1);
  const [account, setAccount] = useState<Account>({ email: "", password: "" });
  const [method, setMethod] = useState<PaymentMethod | undefined>();
  const [cardInfo, setCardInfo] = useState<{ last4: string; brand: string } | undefined>();
  const [promo, setPromo] = useState<{ code: string; discountIDR: number } | undefined>();

  // Derived total IDR (post-discount, with PPN) for display in detail steps
  const totalIDR = useMemo(() => {
    const discounted = Math.max(0, plan.priceIDR - (promo?.discountIDR ?? 0));
    return discounted + Math.round(discounted * PPN_RATE);
  }, [plan.priceIDR, promo]);

  const goBack = () => setStep((s) => Math.max(1, s - 1));
  const advanceToReview = () => setStep(5);

  const renderDetailStep = () => {
    if (!method) {
      // No method picked? Bounce back to method step.
      setStep(3);
      return null;
    }
    const onBack = () => setStep(3);
    switch (method.group) {
      case "card":
        return (
          <CardDetailsStep
            onBack={onBack}
            onContinue={(info) => {
              setCardInfo(info);
              advanceToReview();
            }}
          />
        );
      case "qris":
        return <QrisStep amount={totalIDR} onBack={onBack} onContinue={advanceToReview} />;
      case "wallet_id":
        return <EwalletStep method={method} onBack={onBack} onContinue={advanceToReview} />;
      case "va":
        return <VirtualAccountStep method={method} onBack={onBack} onContinue={advanceToReview} />;
      case "retail":
        return <RetailStep method={method} onBack={onBack} onContinue={advanceToReview} />;
      case "wallet_intl":
        if (method.id === "paypal") return <PaypalStep onBack={onBack} onContinue={advanceToReview} />;
        return <WalletStep method={method} amount={totalIDR} onBack={onBack} onContinue={advanceToReview} />;
      case "giftcard":
        return (
          <GiftCardStep
            onBack={onBack}
            onContinue={advanceToReview}
            onApplyPromo={(code, discountIDR) => setPromo({ code, discountIDR })}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <header className="px-6 md:px-12 py-5 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#141414]/90 backdrop-blur z-40">
        <Link to="/" className="text-red-600 text-2xl md:text-3xl font-bold tracking-tight">
          NETFLIX
        </Link>
        <div className="text-sm text-gray-400 hidden md:block">
          Step {step} of 5 · Secure Checkout
        </div>
        <button
          onClick={() => navigate("/pricing")}
          className="text-sm text-gray-300 hover:text-white"
        >
          Cancel
        </button>
      </header>

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-10">
        <div className="mb-10">
          <CheckoutStepper current={step} />
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-8">
          <div className="min-w-0">
            {step === 1 && <PlanStep plan={plan} onContinue={() => setStep(2)} />}
            {step === 2 && (
              <AccountStep
                initial={account}
                onBack={() => setStep(1)}
                onContinue={(a) => {
                  setAccount(a);
                  setStep(3);
                }}
              />
            )}
            {step === 3 && (
              <PaymentMethodStep
                selected={method?.id}
                onBack={() => setStep(2)}
                onSelect={(m) => {
                  setMethod(m);
                  // Apple/Google/PayPal don't need extra entry beyond their step; gift card sets promo.
                  setStep(4);
                }}
              />
            )}
            {step === 4 && renderDetailStep()}
            {step === 5 && (
              <ReviewStep
                plan={plan}
                account={account}
                methodId={method?.id ?? ""}
                cardInfo={cardInfo}
                promo={promo}
                onBack={() => setStep(4)}
                onPay={() =>
                  navigate("/payment/success", {
                    state: {
                      planId: plan.id,
                      methodId: method?.id,
                      email: account.email,
                      discount: promo?.discountIDR ?? 0,
                    },
                  })
                }
              />
            )}
          </div>

          <PlanSummaryCard
            plan={plan}
            methodId={method?.id}
            promoDiscount={promo?.discountIDR ?? 0}
            promoCode={promo?.code}
          />
        </div>

        <div className="mt-12 text-xs text-gray-500 max-w-2xl">
          By proceeding you authorize Netflix Indonesia to charge your selected payment method for the
          subscription fee plus applicable taxes (VAT 11%). Recurring charges continue monthly until you
          cancel. Cancel anytime in <span className="text-white">Billing</span>.
        </div>
      </div>

      {/* Suppress unused-import warning for getMethod helper kept for future deep-links */}
      <span className="hidden">{getMethod ? "" : ""}</span>
    </div>
  );
}
