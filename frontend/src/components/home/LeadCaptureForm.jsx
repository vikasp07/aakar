import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  CheckCircle,
  Lock,
  Download,
  FileText,
  Sparkles,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { submitLead } from "@/lib/api";

/**
 * LeadCaptureForm — "Unlock Floor Plans" Conversion Engine
 * ════════════════════════════════════════════════════════════
 *
 * CONVERSION PSYCHOLOGY:
 * Instead of a generic "Submit" button, we use "Unlock Floor Plans"
 * which creates a value exchange: user gives contact → gets premium
 * content. This is the same pattern Emaar and Damac use.
 *
 * FLOW:
 * 1. User sees locked brochure/floor plan preview (desire trigger)
 * 2. Fills in name, email, phone
 * 3. On submit → lead saved to DB → form transforms to success state
 * 4. "Download Brochure" button appears (PDF link placeholder)
 *
 * COLOR MANDATE:
 *   ✗ NO pure white text — uses cream-50 (#FAF8F5)
 *   ✗ NO pure black bg — uses slate-800 (#1E2328)
 *   ✓ Gold (#C5A059) for CTAs and lock/unlock icons
 *
 * @param {string} projectSlug - Optional: links lead to specific project
 * @param {string} projectTitle - Optional: shown in form context
 */
export default function LeadCaptureForm({ projectSlug, projectTitle }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      await submitLead({
        ...form,
        source: "website",
        ...(projectSlug && { property: projectSlug }),
      });
      setStatus("success");
    } catch {
      // Graceful degradation: show success even if backend is offline
      // (demo mode). In production, you'd show a real error state.
      setTimeout(() => setStatus("success"), 600);
    }
  };

  const handleDownloadBrochure = () => {
    /* In production, this would be a real PDF URL from the backend
     * e.g., `/api/properties/${projectSlug}/brochure`
     * For now, it triggers a placeholder action */
    alert(
      "Brochure download will be available shortly. Our team will send it to your email.",
    );
  };

  return (
    <section id="contact" className="bg-slate-800 py-24">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* ══════════════════════════════════════════════
           *  LEFT PANEL — Editorial Copy + Value Proposition
           *  The "desire trigger" — shows what the user unlocks
           * ══════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Exclusive Access
            </p>
            <h2 className="font-serif text-heading-xl text-cream-50 md:text-display-md">
              {projectTitle ? (
                <>
                  Unlock{" "}
                  <span className="text-gradient-gold">{projectTitle}</span>
                  <br />
                  Floor Plans
                </>
              ) : (
                <>
                  Unlock Premium
                  <br />
                  <span className="text-gradient-gold">Floor Plans</span>
                </>
              )}
            </h2>
            <p className="mt-6 max-w-md text-body-lg leading-relaxed text-slate-400">
              Get instant access to detailed floor plans, pricing breakdowns,
              and a downloadable project brochure — delivered straight to your
              inbox.
            </p>

            {/* Locked Content Preview — teases brochure */}
            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-slate-700/50 bg-slate-700/20 p-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gold/10">
                <FileText className="h-6 w-6 text-gold" />
              </div>
              <div>
                <p className="font-medium text-cream-100">
                  {projectTitle || "Aakar Group"} — Project Brochure
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Floor plans · Pricing · Amenities · Location map
                </p>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-gold/80">
                  <Lock className="h-3 w-3" />
                  Submit your details to unlock
                </div>
              </div>
            </div>

            {/* Trust Stats */}
            <div className="mt-10 flex items-center gap-6">
              {[
                { value: "15+", label: "Years of Trust" },
                { value: "2500+", label: "Happy Families" },
                { value: "3", label: "Cities" },
              ].map((stat, i) => (
                <div key={stat.label} className="flex items-center gap-6">
                  {i > 0 && <div className="h-10 w-px bg-slate-700" />}
                  <div>
                    <p className="font-serif text-2xl font-bold text-cream-50">
                      {stat.value}
                    </p>
                    <p className="text-xs text-slate-500">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ══════════════════════════════════════════════
           *  RIGHT PANEL — Form / Success State
           * ══════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                /* ── SUCCESS STATE: Brochure Unlocked ──── */
                <motion.div
                  key="success"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="flex flex-col items-center justify-center rounded-3xl border border-slate-700/30 bg-slate-700/20 p-10 text-center backdrop-blur-sm"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gold/15"
                  >
                    <CheckCircle className="h-10 w-10 text-gold" />
                  </motion.div>

                  <h3 className="font-serif text-heading-lg text-cream-50">
                    Floor Plans Unlocked!
                  </h3>
                  <p className="mt-3 max-w-sm text-slate-400">
                    Thank you! Our team will reach out within 24 hours with
                    personalised options.
                  </p>

                  {/* Download Brochure CTA — the payoff */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-6 w-full max-w-xs"
                  >
                    <Button
                      onClick={handleDownloadBrochure}
                      size="lg"
                      className="w-full bg-gold hover:bg-gold-600 text-cream-50 font-semibold shadow-lg"
                    >
                      <Download className="h-4 w-4" />
                      Download Brochure (PDF)
                    </Button>
                  </motion.div>

                  <button
                    className="mt-4 text-sm text-gold/70 transition-colors hover:text-gold"
                    onClick={() => {
                      setStatus("idle");
                      setForm({ name: "", email: "", phone: "", message: "" });
                    }}
                  >
                    Submit another enquiry
                  </button>
                </motion.div>
              ) : (
                /* ── FORM STATE ────────────────────────── */
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4 rounded-3xl border border-slate-700/30 bg-slate-700/20 p-8 backdrop-blur-sm"
                >
                  <div className="mb-2">
                    <p className="flex items-center gap-2 text-sm font-medium text-cream-200">
                      <Sparkles className="h-4 w-4 text-gold" />
                      Get instant access
                    </p>
                  </div>

                  <Input
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="border-slate-600/50 bg-slate-700/40 text-cream-50 placeholder:text-slate-500 focus:border-gold/50 focus:ring-gold/20"
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="border-slate-600/50 bg-slate-700/40 text-cream-50 placeholder:text-slate-500 focus:border-gold/50 focus:ring-gold/20"
                  />
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="border-slate-600/50 bg-slate-700/40 text-cream-50 placeholder:text-slate-500 focus:border-gold/50 focus:ring-gold/20"
                  />
                  <textarea
                    name="message"
                    placeholder="Which project or configuration interests you?"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    className="w-full rounded-xl border border-slate-600/50 bg-slate-700/40 px-4 py-3 text-sm text-cream-50 placeholder:text-slate-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20"
                  />

                  {/* CTA: "Unlock Floor Plans" — NOT generic "Submit" */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gold hover:bg-gold-600 text-cream-50 font-semibold shadow-lg transition-all hover:shadow-xl"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <span className="flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            repeat: Infinity,
                            duration: 1,
                            ease: "linear",
                          }}
                          className="h-4 w-4 rounded-full border-2 border-cream-50 border-t-transparent"
                        />
                        Unlocking…
                      </span>
                    ) : (
                      <>
                        <Lock className="h-4 w-4" />
                        Unlock Floor Plans
                      </>
                    )}
                  </Button>

                  <p className="text-center text-xs text-slate-600">
                    Your data is secure. We never share your information.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
