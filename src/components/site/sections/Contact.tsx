import { motion } from "framer-motion";
import { Info, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { brand, budgets } from "@/content/site";
import { fadeUp, slideIn, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Magnetic, Orb, Reveal, SectionHeading } from "../primitives";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  website: z.string().trim().max(255, "Website is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters).")
    .max(1000, "Please keep it under 1000 characters."),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const fieldClass =
  "h-12 rounded-xl border-input bg-surface/70 text-base transition-shadow duration-300 placeholder:text-muted-foreground/70 hover:border-neon-blue/50 focus-visible:border-neon-cyan focus-visible:ring-2 focus-visible:ring-neon-cyan/30 focus-visible:shadow-glow-cyan md:text-base";

const details = [
  { icon: Mail, label: "Email", value: brand.email },
  { icon: Phone, label: "Phone", value: brand.phone },
  { icon: MapPin, label: "Where we work", value: brand.location },
];

export function Contact() {
  const [budget, setBudget] = useState<string>(budgets[1]);
  const [errors, setErrors] = useState<Errors>({});
  const [checked, setChecked] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = schema.safeParse(data);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !(key in next)) next[key as keyof Errors] = issue.message;
      }
      setErrors(next);
      setChecked(false);
      return;
    }
    // Demo only: there is nowhere to send the message yet, so nothing is sent.
    setErrors({});
    setChecked(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32">
      <Orb className="bottom-[-20%] left-[-10%] size-128 bg-neon-cyan/12" />
      <Orb className="top-[-10%] right-[-10%] size-112 bg-neon-violet/14" />
      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading
            align="left"
            eyebrow="Contact"
            title={
              <>
                Let's map your <span className="text-gradient">search advantage</span>
              </>
            }
            description="Tell us about your goals and we will come back with a free AI-powered audit and a growth forecast."
          />
          <Reveal className="mt-10 space-y-4">
            {details.map((item) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                className="glass flex items-center gap-4 rounded-2xl p-4"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-neon-cyan/10 text-neon-cyan">
                  <item.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="truncate font-medium">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </Reveal>
        </div>

        <motion.form
          variants={slideIn("right")}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          onSubmit={onSubmit}
          noValidate
          className="glass neon-border relative rounded-3xl p-6 shadow-panel sm:p-9"
        >
          <p className="flex items-start gap-2.5 rounded-xl border border-neon-violet/30 bg-neon-violet/10 px-4 py-3 text-sm text-foreground/90">
            <Info className="mt-0.5 size-4 shrink-0 text-neon-violet" />
            <span>Demo form: it is not connected yet, so messages are not sent or saved.</span>
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Your name" error={errors.name}>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                placeholder="Alex Morgan"
                maxLength={100}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={fieldClass}
              />
            </Field>
            <Field id="email" label="Work email" error={errors.email}>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="alex@company.com"
                maxLength={255}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={fieldClass}
              />
            </Field>
          </div>
          <div className="mt-5">
            <Field id="website" label="Website (optional)" error={errors.website}>
              <Input
                id="website"
                name="website"
                inputMode="url"
                autoComplete="url"
                placeholder="company.com"
                maxLength={255}
                className={fieldClass}
              />
            </Field>
          </div>

          <fieldset className="mt-5">
            <legend className="text-sm font-medium">Monthly budget</legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {budgets.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={budget === option}
                  onClick={() => setBudget(option)}
                  className={cn(
                    "min-h-11 rounded-full border px-4 text-sm font-medium transition-all duration-300",
                    budget === option
                      ? "border-neon-cyan bg-neon-cyan/15 text-neon-cyan shadow-glow-cyan"
                      : "border-input bg-surface/70 text-muted-foreground hover:border-neon-blue/50 hover:text-foreground",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-5">
            <Field id="message" label="What would you like to achieve?" error={errors.message}>
              <Textarea
                id="message"
                name="message"
                rows={5}
                maxLength={1000}
                placeholder="We want to grow organic revenue in our main market..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={cn(fieldClass, "h-auto min-h-32 py-3")}
              />
            </Field>
          </div>

          <Magnetic className="mt-7 w-full" strength={0.12}>
            <Button type="submit" variant="neon" size="xl" className="w-full">
              Request my free audit <Send />
            </Button>
          </Magnetic>

          <p role="status" aria-live="polite" className="mt-4 min-h-5 text-sm text-neon-cyan">
            {checked
              ? "Your details look good, but this demo form is not connected yet, so nothing was sent."
              : ""}
          </p>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
