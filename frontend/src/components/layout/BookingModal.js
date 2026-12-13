import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { BOOKING, WHATSAPP_LINK } from "@/data/copy";
import { useUI } from "@/context/UIContext";
import { Corners, Rec } from "@/components/ui-cb/Bits";
import { Logo } from "@/components/layout/Logo";
import { WhatsAppLink } from "@/components/layout/WhatsApp";
import { trackEvent } from "@/lib/analytics";

// Static site: there is no server. The form opens WhatsApp with the details pre-filled.
export const bookingWhatsAppUrl = (link, f) => {
  const url = new URL(link);
  const lines = ["Hi ClickBee, I'd like to book my free call.", `Name: ${f.name.trim()}`];
  if (f.business_name.trim()) lines.push(`Business: ${f.business_name.trim()}`);
  lines.push(`Phone: ${f.phone.trim()}`);
  if (f.holding_back.trim()) lines.push(`What's holding me back: ${f.holding_back.trim()}`);
  url.searchParams.set("text", lines.join("\n"));
  return url.toString();
};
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

const NEXT_STEPS = [
  ["Press send in WhatsApp", "Your details are already typed out. Nothing reaches us until you hit send."],
  ["We reply in the same chat", "We'll message you back there to fix a time that suits you."],
  ["We talk about your growth", "A real conversation about what's holding you back. No fluff, no 50-page proposal."],
];

const Success = ({ onClose, url }) => (
  <motion.div data-testid="booking-success" className="relative pt-7" initial="hide" animate="show"
    variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } }}>
    {[
      <Logo key="logo" testId="booking-success-logo" className="w-32" />,
      <h3 key="h" data-testid="booking-success-title" className="mt-6 text-3xl font-bold sm:text-4xl">Thank you. <span className="text-[#FFB800]">One tap left.</span></h3>,
      <p key="p" className="mt-2 text-[15px] text-[#A3A3A3]">WhatsApp has opened with your details filled in. Here's what happens next.</p>,
      <ol key="ol" className="mt-7 space-y-3" data-testid="booking-success-steps">
        {NEXT_STEPS.map(([title, text], i) => (
          <li key={title} className="flex gap-4 rounded-xl border border-white/10 bg-[#050505] p-4">
            <span className="label-mono mt-0.5 text-[#FFB800]">0{i + 1}</span>
            <span>
              <span className="block font-semibold text-white">{title}</span>
              <span className="mt-1 block text-sm text-[#A3A3A3]">{text}</span>
            </span>
          </li>
        ))}
      </ol>,
      <div key="cta" className="mt-7 flex flex-col gap-3 sm:flex-row">
        <a href={url} target="_blank" rel="noopener noreferrer" data-testid="booking-success-whatsapp-btn" className="btn-gold flex-1 justify-center">
          Open WhatsApp again <ArrowUpRight size={18} />
        </a>
        <button data-testid="booking-success-close" onClick={onClose} className="btn-ghost justify-center">Back to the site</button>
      </div>,
    ].map((el) => (
      <motion.div key={el.key} variants={{ hide: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}>{el}</motion.div>
    ))}
  </motion.div>
);

export const BookingModal = () => {
  const { bookingOpen, setBookingOpen } = useUI();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [sentUrl, setSentUrl] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const close = (v) => {
    setBookingOpen(v);
    if (!v) setTimeout(() => { setStatus("idle"); setError(""); }, 400);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) { setError("Please add your name and a phone / WhatsApp number."); return; }
    if (WHATSAPP_LINK.startsWith("[")) { setError("Booking isn't connected yet: the WhatsApp link has not been set."); return; }
    const url = bookingWhatsAppUrl(WHATSAPP_LINK, form);
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
    trackEvent("generate_lead", { form: "book_call" });
    setForm(EMPTY); setStatus("done"); setError("");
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
                  <Rec label={status === "done" ? "Almost booked" : "Free call · 1 step"} />
                  <Dialog.Close data-testid="booking-close-btn" aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:border-[#FFB800]"><X size={18} /></Dialog.Close>
                </div>
                {status === "done" ? <Success onClose={() => close(false)} url={sentUrl} /> : (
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
                        <button type="submit" data-testid="booking-submit-btn" className="btn-gold flex-1 justify-center">
                          Book My Free Call <ArrowUpRight size={18} />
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
