import { cn } from "@/lib/utils";

export function ToothMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-5", className)}
    >
      <path d="M7.5 3.5c-2.2 0-4 1.8-4 4.3 0 2 .7 3.4 1.4 5 .7 1.7.9 3.3 1.3 5.4.2 1.2 1 2.3 2 2.3 1.2 0 1.5-1.4 1.8-2.7.3-1.3.6-2.2 1.5-2.2s1.2.9 1.5 2.2c.3 1.3.6 2.7 1.8 2.7 1 0 1.8-1.1 2-2.3.4-2.1.6-3.7 1.3-5.4.7-1.6 1.4-3 1.4-5 0-2.5-1.8-4.3-4-4.3-1.7 0-2.6.6-4.5.6s-2.8-.6-4.5-.6Z" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn("flex items-center gap-2.5 font-semibold tracking-tight", className)}>
      <span className="bg-primary text-primary-foreground grid size-9 place-items-center rounded-xl">
        <ToothMark />
      </span>
      <span className="text-lg">
        SmileDesk <span className="text-primary">AI</span>
      </span>
    </a>
  );
}
