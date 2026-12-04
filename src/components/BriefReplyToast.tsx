import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

interface BriefReplyToastProps {
  open: boolean;
  onClose: () => void;
  durationMs?: number;
  resetKey?: number;
}

export default function BriefReplyToast({
  open,
  onClose,
  durationMs = 6000,
  resetKey = 0,
}: BriefReplyToastProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      onClose();
    }, durationMs);
    return () => window.clearTimeout(timer);
  }, [open, onClose, durationMs, resetKey]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-4 left-4 right-4 z-50 sm:bottom-6 sm:right-6 sm:left-auto sm:w-[360px]"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            key="brief-reply-toast"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
            }
            className="pointer-events-auto flex items-start gap-3 rounded-[14px] border border-white/10 bg-[#111111] px-4 py-3.5 font-sans text-[13px] text-white shadow-[0_12px_32px_rgba(20,17,15,0.22)]"
          >
            <span
              aria-hidden="true"
              className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500"
            />
            <div className="min-w-0 flex-1 leading-snug">
              <p className="font-semibold text-white">
                We typically reply within 90 minutes
              </p>
              <p className="mt-0.5 text-[13px] text-white/75">
                Fill in the brief below and you&apos;ll get a flat price back the same day.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notification"
              className="-mr-1 -mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
