import type { Metadata } from "next";
import PageHeader from "../../_components/PageHeader";
import PlanForm from "../../_components/PlanForm";

export const metadata: Metadata = { title: "Add plan" };

const NewPlanPage = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Add plan"
        description="Create a new pricing plan shown on the public pricing page."
      />
      <PlanForm />
    </div>
  );
};

export default NewPlanPage;
