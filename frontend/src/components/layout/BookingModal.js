import { useState } from "react";
import axios from "axios";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight, Loader2, CheckCircle2 } from "lucide-react";
import { BOOKING } from "@/data/copy";
import { useUI } from "@/context/UIContext";
import { Corners, Rec } from "@/components/ui-cb/Bits";
import { WhatsAppLink } from "@/components/layout/WhatsApp";
import { trackEvent } from "@/lib/analytics";

const API = process.env.REACT_APP_BACKEND_URL ? `${process.env.REACT_APP_BACKEND_URL}/api` : null;
const EMPTY = { name: "", business_name: "", phone: "", holding_back: "" };

const Field = ({ id, label, textarea, ...props }) => {
  const C = textarea ? "textarea" : "input";
  return (
    <label htmlFor={id} className="block">
      <span className="label-mono mb-2 block text-[#A3A3A3]">{label}</span>
      <C id={id} data-testid={`booking-${id}-input`} rows={textarea ? 3 : undefined}
        className="w-full resize-none rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-[15px] text-white placeholder:text-[#8C8C8C] transition-[border-color] focus:border-[#FFB800] focus:outline-none"
        {...props} />
    </label>
  );
};

const Success = ({ onClose }) => (
  <div data-testid="booking-success" className="py-10 text-center">
    <CheckCircle2 className="mx-auto text-[#FFB800]" size={44} strokeWidth={1.5} />
    <h3 className="mt-5 text-2xl font-bold">Got it. Thank you.</h3>
    <p className="mx-auto mt-3 max-w-xs text-[#A3A3A3]">We'll reach out on the number you gave us to set up your free call.</p>
    <button data-testid="booking-success-close" onClick={onClose} className="btn-ghost mt-8">Close</button>
  </div>
);

export const BookingModal = () => {
  const { bookingOpen, setBookingOpen } = useUI();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const close = (v) => {
    setBookingOpen(v);
    if (!v) setTimeout(() => { setStatus("idle"); setError(""); }, 400);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) { setError("Please add your name and a phone / WhatsApp number."); return; }
    if (!API) { setError("Booking isn't connected yet. Please use WhatsApp for now."); return; }
    setStatus("loading"); setError("");
    try {
      await axios.post(`${API}/leads`, form);
      trackEvent("generate_lead", { form: "book_call" });
      setForm(EMPTY); setStatus("done");
    } catch (err) {
      setStatus("idle");
      setError(err?.response?.data?.detail?.[0]?.msg ?? "Something went wrong. Please try again or message us on WhatsApp.");
    }
  };

  return (
    <Dialog.Root open={bookingOpen} onOpenChange={close}>
      <AnimatePresence>
        {bookingOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            </Dialog.Overlay>
            <Dialog.Content forceMount aria-describedby="booking-desc" onClick={(e) => e.target === e.currentTarget && close(false)}
              className="fixed inset-0 z-[81] flex items-end justify-center sm:items-center sm:p-6">
              <motion.div data-testid="global-booking-modal" data-lenis-prevent
                className="relative max-h-[92svh] w-full overflow-y-auto rounded-t-3xl border border-white/10 bg-[#0D0D0D] p-6 sm:w-[min(560px,92vw)] sm:rounded-3xl sm:p-9"
                initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-80 -translate-x-1/2 rounded-full bg-[#FFB800]/15 blur-3xl" />
                <Corners inset="12px" className="hidden sm:block" />
                <div className="relative flex items-center justify-between">
                  <Rec label="Free call · 1 step" />
                  <Dialog.Close data-testid="booking-close-btn" aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:border-[#FFB800]"><X size={18} /></Dialog.Close>
                </div>
                {status === "done" ? <Success onClose={() => close(false)} /> : (
                  <>
                    <Dialog.Title className="relative mt-6 text-3xl font-bold sm:text-4xl">{BOOKING.title}</Dialog.Title>
                    <Dialog.Description id="booking-desc" className="relative mt-2 text-[15px] text-[#A3A3A3]">{BOOKING.intro}</Dialog.Description>
                    <form onSubmit={submit} className="relative mt-7 space-y-4" data-testid="booking-form">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field id="name" label={BOOKING.fields.name} value={form.name} onChange={set("name")} autoComplete="name" required />
                        <Field id="business" label={BOOKING.fields.business} value={form.business_name} onChange={set("business_name")} autoComplete="organization" />
                      </div>
                      <Field id="phone" label={BOOKING.fields.phone} value={form.phone} onChange={set("phone")} type="tel" autoComplete="tel" required />
                      <Field id="holding" label={BOOKING.fields.holding} value={form.holding_back} onChange={set("holding_back")} textarea />
                      {error && <p data-testid="booking-error" role="alert" className="text-sm text-[#FF8A80]">{error}</p>}
                      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                        <button type="submit" data-testid="booking-submit-btn" disabled={status === "loading"} className="btn-gold flex-1 justify-center disabled:opacity-70">
                          {status === "loading" ? <Loader2 size={18} className="animate-spin" /> : <>Book My Free Call <ArrowUpRight size={18} /></>}
                        </button>
                        <WhatsAppLink testId="booking-whatsapp-btn" className="btn-ghost justify-center">Chat on WhatsApp</WhatsAppLink>
                      </div>
                    </form>
                  </>
                )}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
};
