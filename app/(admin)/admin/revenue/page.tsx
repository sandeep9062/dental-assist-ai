import React from "react";
import { CreditCard, TrendingUp, Users } from "lucide-react";
import PageHeader from "../_components/PageHeader";
import StatCard from "../_components/StatCard";
import Pill, { type Tone } from "../_components/Pill";
import { payments, planBreakdown } from "../_data/mock";

export const metadata = { title: "Revenue" };

const PAYMENT_TONE: Record<string, Tone> = {
  paid: "green",
  failed: "red",
  refunded: "neutral",
};

const RevenuePage = () => {
  return (
    <>
      <PageHeader
        title="Revenue"
        description="Subscriptions and recent payments."
      />

      {/* Sample figures */}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Monthly recurring revenue" value="₹1,75,602" icon={TrendingUp} />
        <StatCard label="Paying customers" value={198} icon={Users} />
        <StatCard label="Failed payments" value={payments.filter((p) => p.status === "failed").length} icon={CreditCard} hint="Follow up" />
      </ul>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Plan breakdown */}
        <section
          aria-labelledby="plans-title"
          className="rounded-2xl border border-neutral-200 bg-white/60 p-5 backdrop-blur-sm lg:col-span-2 dark:border-neutral-800 dark:bg-neutral-900/60"
        >
          <h2 id="plans-title" className="text-lg font-semibold text-slate-700 dark:text-slate-200">
            By plan
          </h2>
          <ul className="mt-4 divide-y divide-neutral-200 dark:divide-neutral-800">
            {planBreakdown.map((p) => (
              <li key={p.plan} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{p.plan}</p>
                  <p className="text-xs text-neutral-500">{p.users.toLocaleString()} users</p>
                </div>
                <p className="text-sm font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                  {p.mrr}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Payments */}
        <section
          aria-labelledby="payments-title"
          className="overflow-hidden rounded-2xl border border-neutral-200 bg-white/60 backdrop-blur-sm lg:col-span-3 dark:border-neutral-800 dark:bg-neutral-900/60"
        >
          <h2 id="payments-title" className="px-5 pt-5 text-lg font-semibold text-slate-700 dark:text-slate-200">
            Recent payments
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="border-y border-neutral-200 bg-neutral-50/70 text-xs uppercase tracking-wide text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/60">
                <tr>
                  <th scope="col" className="px-5 py-2.5 font-medium">Customer</th>
                  <th scope="col" className="px-5 py-2.5 font-medium">Plan</th>
                  <th scope="col" className="px-5 py-2.5 font-medium">Amount</th>
                  <th scope="col" className="px-5 py-2.5 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {payments.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-blue-500/5">
                    <td className="px-5 py-3">
                      <p className="font-medium text-slate-700 dark:text-slate-200">{p.customer}</p>
                      <p className="text-xs text-neutral-500">{p.when}</p>
                    </td>
                    <td className="px-5 py-3 text-neutral-600 dark:text-neutral-400">{p.plan}</td>
                    <td className="px-5 py-3 tabular-nums text-neutral-600 dark:text-neutral-400">{p.amount}</td>
                    <td className="px-5 py-3">
                      <Pill tone={PAYMENT_TONE[p.status]}>
                        {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                      </Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <p className="text-center text-xs text-neutral-500">
        Showing sample data. Connect your payment provider to see real figures.
      </p>
    </>
  );
};

export default RevenuePage;
