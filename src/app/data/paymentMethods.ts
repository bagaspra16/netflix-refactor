export type MethodGroup =
  | "card"
  | "wallet_intl"
  | "wallet_id"
  | "qris"
  | "va"
  | "retail"
  | "giftcard";

export type PaymentMethod = {
  id: string;
  name: string;
  group: MethodGroup;
  /** Short label rendered as a brand-style badge when we don't ship a real logo. */
  badge?: string;
  /** Tailwind classes describing the brand color of the badge tile. */
  badgeClass?: string;
  /** Optional processing fee in IDR. */
  feeIDR?: number;
  description?: string;
};

export const PAYMENT_METHODS: PaymentMethod[] = [
  // Cards
  {
    id: "card",
    name: "Credit / Debit Card",
    group: "card",
    description: "Visa, Mastercard, JCB, American Express",
    badge: "CARD",
    badgeClass: "bg-gradient-to-br from-indigo-500 to-purple-600 text-white",
  },

  // International wallets
  {
    id: "paypal",
    name: "PayPal",
    group: "wallet_intl",
    description: "Pay with your PayPal balance or linked bank",
    badge: "PP",
    badgeClass: "bg-[#003087] text-white",
  },
  {
    id: "apple_pay",
    name: "Apple Pay",
    group: "wallet_intl",
    description: "Confirm with Face ID or Touch ID",
    badge: "",
    badgeClass: "bg-black text-white",
  },
  {
    id: "google_pay",
    name: "Google Pay",
    group: "wallet_intl",
    description: "Pay quickly with Google",
    badge: "G",
    badgeClass: "bg-white text-black",
  },

  // Indonesian e-wallets
  {
    id: "gopay",
    name: "GoPay",
    group: "wallet_id",
    description: "Pay with your Gojek balance",
    badge: "GoPay",
    badgeClass: "bg-[#00AED6] text-white",
    feeIDR: 0,
  },
  {
    id: "ovo",
    name: "OVO",
    group: "wallet_id",
    description: "Pay with OVO Cash",
    badge: "OVO",
    badgeClass: "bg-[#4C2A86] text-white",
  },
  {
    id: "dana",
    name: "DANA",
    group: "wallet_id",
    description: "Bayar lebih cepat dengan DANA",
    badge: "DANA",
    badgeClass: "bg-[#118EEA] text-white",
  },
  {
    id: "shopeepay",
    name: "ShopeePay",
    group: "wallet_id",
    description: "Use your Shopee balance",
    badge: "Shopee",
    badgeClass: "bg-[#EE4D2D] text-white",
  },
  {
    id: "linkaja",
    name: "LinkAja",
    group: "wallet_id",
    description: "Bayar dengan LinkAja",
    badge: "Link",
    badgeClass: "bg-[#E50019] text-white",
  },

  // QRIS
  {
    id: "qris",
    name: "QRIS",
    group: "qris",
    description: "Scan once, pay with any QRIS-supported app",
    badge: "QRIS",
    badgeClass: "bg-gradient-to-br from-red-600 to-orange-500 text-white",
  },

  // Virtual Accounts
  {
    id: "va_bca",
    name: "BCA Virtual Account",
    group: "va",
    description: "Bayar via ATM / m-BCA / KlikBCA",
    badge: "BCA",
    badgeClass: "bg-[#0060AF] text-white",
  },
  {
    id: "va_mandiri",
    name: "Mandiri Virtual Account",
    group: "va",
    description: "Bayar via Livin' by Mandiri / ATM",
    badge: "Mandiri",
    badgeClass: "bg-[#003D79] text-yellow-400",
  },
  {
    id: "va_bni",
    name: "BNI Virtual Account",
    group: "va",
    description: "Bayar via wondr by BNI / ATM",
    badge: "BNI",
    badgeClass: "bg-[#F58220] text-white",
  },
  {
    id: "va_bri",
    name: "BRI Virtual Account",
    group: "va",
    description: "Bayar via BRImo / ATM",
    badge: "BRI",
    badgeClass: "bg-[#00529C] text-white",
  },
  {
    id: "va_permata",
    name: "Permata Virtual Account",
    group: "va",
    description: "Bayar via PermataMobile X / ATM",
    badge: "Permata",
    badgeClass: "bg-[#00773F] text-white",
  },
  {
    id: "va_cimb",
    name: "CIMB Niaga Virtual Account",
    group: "va",
    description: "Bayar via OCTO Mobile / ATM",
    badge: "CIMB",
    badgeClass: "bg-[#A4123F] text-white",
  },

  // Retail outlets
  {
    id: "alfamart",
    name: "Alfamart",
    group: "retail",
    description: "Bayar di kasir Alfamart terdekat",
    badge: "Alfa",
    badgeClass: "bg-[#E20613] text-yellow-400",
  },
  {
    id: "indomaret",
    name: "Indomaret",
    group: "retail",
    description: "Bayar di kasir Indomaret terdekat",
    badge: "Indo",
    badgeClass: "bg-[#FFC72C] text-[#003594]",
  },

  // Gift / promo
  {
    id: "giftcard",
    name: "Gift Card / Voucher",
    group: "giftcard",
    description: "Redeem a 16-digit Netflix gift code",
    badge: "GIFT",
    badgeClass: "bg-gradient-to-br from-pink-500 to-rose-600 text-white",
  },
];

export const METHOD_GROUPS: { id: MethodGroup; label: string }[] = [
  { id: "card", label: "Credit & Debit Card" },
  { id: "wallet_intl", label: "International Wallets" },
  { id: "wallet_id", label: "E-Wallet Indonesia" },
  { id: "qris", label: "QRIS" },
  { id: "va", label: "Virtual Account Bank" },
  { id: "retail", label: "Retail Outlet" },
  { id: "giftcard", label: "Gift Card / Promo" },
];

export const getMethod = (id: string | null | undefined): PaymentMethod | undefined =>
  PAYMENT_METHODS.find((m) => m.id === id);
