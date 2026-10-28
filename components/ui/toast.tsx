"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type ShowToast = (message: string) => void;

const ToastContext = createContext<ShowToast>(() => {});

/** Shows a short message. Must be used inside <ToastProvider>. */
export function useToast(): ShowToast {
  return useContext(ToastContext);
}

const visibleFor = 4000;

/**
 * Hosts one toast at a time (PROJECT_SPEC §5.6): bottom-center, ink background,
 * auto-dismisses after 4 seconds. The live region is always in the page so
 * screen readers announce each new message.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const nextId = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  const show = useCallback<ShowToast>((message) => {
    window.clearTimeout(timer.current);
    nextId.current += 1;
    setToast({ id: nextId.current, message });
    timer.current = window.setTimeout(() => setToast(null), visibleFor);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <ToastContext value={show}>
      {children}
      <div
        role="status"
        aria-live="polite"
        // Sits above the mobile tab bar; lower on desktop.
        className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 md:bottom-8"
      >
        {toast && (
          <p
            key={toast.id}
            className="pointer-events-auto flex max-w-md animate-rise items-center gap-3 rounded-full bg-ink-900 py-2 pr-2 pl-5 text-small text-cream-50 shadow-lift"
          >
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss message"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-cream-50 transition-colors hover:bg-ink-600"
            >
              <span aria-hidden="true">✕</span>
            </button>
          </p>
        )}
      </div>
    </ToastContext>
  );
}
