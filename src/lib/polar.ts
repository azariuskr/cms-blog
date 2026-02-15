import { Polar } from "@polar-sh/sdk";

export const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN!,
  server: process.env.NODE_ENV === "production" ? "production" : "sandbox",
});

export const PRODUCT_TIERS = {
  starter: {
    name: "Starter",
    description: "Perfect for individual bloggers",
    price: 99,
    features: ["3 blogs", "10,000 visitors", "5GB storage", "Basic support"],
    productId: process.env.POLAR_STARTER_PRODUCT_ID,
  },
  professional: {
    name: "Professional",
    description: "For professional creators",
    price: 499,
    features: ["Unlimited blogs", "100,000 visitors", "AI assistant", "Priority support"],
    productId: process.env.POLAR_PROFESSIONAL_PRODUCT_ID,
  },
};

export type SubscriptionTier = keyof typeof PRODUCT_TIERS;
