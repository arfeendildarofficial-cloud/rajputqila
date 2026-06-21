import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Check, Send } from "lucide-react";
import { toast } from "sonner";

const EVENT_TYPES = [
  "Wedding Reception",
  "Corporate Event",
  "Birthday Party",
  "Private Party",
  "Anniversary Celebration",
  "Social Event",
];

export function ReservationForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      toast.success("Reservation request received", {
        description: "Our planner will call you on the number provided within 24 hours.",
      });
    }, 900);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center gap-4 rounded-sm border border-gold/40 bg-cream-2 p-12 text-center"
      >
        <div className="grid size-16 place-items-center rounded-full bg-gold/15 text-gold">
          <Check className="size-8" />
        </div>
        <h3 className="font-display text-3xl text-maroon">Request received</h3>
        <p className="max-w-md text-sm text-ink/65">
          Thank you. A senior planner will reach out within 24 hours. For urgent bookings, call{" "}
          <a href="tel:+923322422627" className="font-semibold text-maroon">
            +92 332 2422627
          </a>{" "}
          — we answer 24/7.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Full Name" name="name" placeholder="Your name" required />
        <Field label="Phone" name="phone" type="tel" placeholder="+92 3XX XXXXXXX" required />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Event Type</Label>
          <select
            name="event"
            required
            className="w-full border-b border-maroon/20 bg-transparent py-3 text-sm text-ink focus:border-gold focus:outline-none"
            defaultValue=""
          >
            <option value="" disabled>
              Select an event…
            </option>
            {EVENT_TYPES.map((e) => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </div>
        <Field
          label="Guest Count"
          name="guests"
          type="number"
          placeholder="e.g. 350"
          min={50}
          required
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Event Date" name="date" type="date" required />
        <div className="space-y-2">
          <Label>Time</Label>
          <select
            name="time"
            required
            className="w-full border-b border-maroon/20 bg-transparent py-3 text-sm text-ink focus:border-gold focus:outline-none"
            defaultValue=""
          >
            <option value="" disabled>
              Choose…
            </option>
            <option>Day</option>
            <option>Night</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Message</Label>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us about your vision, venue, dietary requirements…"
          className="w-full resize-none border-b border-maroon/20 bg-transparent py-3 text-sm text-ink placeholder:text-ink/30 focus:border-gold focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-3 rounded-sm bg-maroon px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-cream shadow-lg transition-all hover:bg-ink disabled:opacity-60"
      >
        <Send className="size-4" />
        {loading ? "Sending…" : "Reserve Your Date"}
      </button>

      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/45">
        Or call us anytime · Open 24/7
      </p>
    </form>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
      {children}
    </label>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const { label, ...rest } = props;
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <input
        {...rest}
        className="w-full border-b border-maroon/20 bg-transparent py-3 text-sm text-ink placeholder:text-ink/30 focus:border-gold focus:outline-none"
      />
    </div>
  );
}