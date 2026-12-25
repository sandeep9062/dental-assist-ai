import type { Metadata } from "next";
import PageHeader from "../../../_components/PageHeader";
import PlanForm from "../../../_components/PlanForm";

export const metadata: Metadata = { title: "Edit plan" };

type Ctx = { params: Promise<{ id: string }> };

const EditPlanPage = async ({ params }: Ctx) => {
  const { id } = await params;
  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit plan"
        description="Changes are reflected on the public pricing page right away."
      />
      <PlanForm planId={id} />
    </div>
  );
};

export default EditPlanPage;
