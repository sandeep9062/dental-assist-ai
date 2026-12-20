import { Suspense } from "react";
import AgentContent from "./AgentContent";

export default function AgentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center text-sm text-neutral-500">
          Loading AI agent form...
        </div>
      }
    >
      <AgentContent />
    </Suspense>
  );
}
