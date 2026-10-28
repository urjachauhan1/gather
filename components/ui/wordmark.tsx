import { cn } from "@/lib/utils/cn";

/** The Gather logo: a coral asterisk tile plus the lowercase "gather." wordmark. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("group inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className="inline-flex size-10 items-center justify-center rounded-[0.8rem] bg-coral-600 text-white shadow-paper transition duration-300 ease-spring group-hover:rotate-12"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        >
          <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
        </svg>
      </span>
      <span className="font-display text-[1.65rem] leading-none font-semibold tracking-tight">
        gather<span className="text-coral-600">.</span>
      </span>
    </span>
  );
}
