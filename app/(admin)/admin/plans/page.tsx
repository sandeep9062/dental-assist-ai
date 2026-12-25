import type { Metadata } from "next";

import PlansTable from "../_components/PlansTable";

export const metadata: Metadata = { title: "Pricing plans" };

const PlansPage = () => {
  return (
    <div className="space-y-6">
      <PlansTable />
    </div>
  );
};

export default PlansPage;
