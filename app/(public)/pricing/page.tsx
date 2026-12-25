import type { Metadata } from "next";
import PricingClient from "./PricingClient";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple pricing for the AI dental assistant. Start free, upgrade when you need more.",
};

export default function PricingPage() {
  return <PricingClient />;
}
