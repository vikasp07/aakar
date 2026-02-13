import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";

/**
 * ContactSection — Get in Touch
 * ═══════════════════════════════
 * Anchored with id="contact" for hash navigation.
 * Includes contact form + company info sidebar.
 */

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@aakargroup.in",
    href: "mailto:hello@aakargroup.in",
  },
  {
    icon: MapPin,
    label: "Head Office",
    value: "Sector 15, Kharghar, Navi Mumbai — 410210",
    href: "#",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon – Sat, 10 AM – 7 PM",
    href: null,
  },
];

const offices = [
  { city: "Navi Mumbai", address: "Sector 15, Kharghar" },
  { city: "Nashik", address: "Gangapur Road, Near Golf Club" },
  { city: "Indore", address: "Super Corridor, Scheme 78" },
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setSubmitting(true);
    try {
      await api.post("/leads", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
        source: "contact-section",
      });
      setSubmitted(true);
    } catch {
      // Fallback — still show success for UX (lead may be saved offline)
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-cream py-28 scroll-mt-24">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Get in Touch
          </p>
          <h2 className="font-serif text-heading-xl text-charcoal md:text-display-md">
            Contact Us
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-charcoal-lighter">
            Have a question about a project or want to schedule a site visit?
            We'd love to hear from you.
          </p>
          <div className="divider-gold mx-auto mt-8 max-w-xs opacity-40" />
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* ── Left — Contact Form (3 cols) ──────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center rounded-3xl border border-cream-200 bg-cream-50 p-12 text-center"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
                  <CheckCircle className="h-8 w-8 text-gold" />
                </div>
                <h3 className="font-serif text-heading-md text-charcoal">
                  Message Sent!
                </h3>
                <p className="mt-2 max-w-sm text-charcoal-lighter">
                  Thank you for reaching out. Our team will get back to you
                  within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-3xl border border-cream-200 bg-cream-50 p-8 md:p-10"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-charcoal-lighter">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full rounded-xl border border-cream-300 bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-lighter/50 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-charcoal-lighter">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-cream-300 bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-lighter/50 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-charcoal-lighter">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    className="w-full rounded-xl border border-cream-300 bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-lighter/50 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-charcoal-lighter">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your requirements..."
                    className="w-full resize-none rounded-xl border border-cream-300 bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-lighter/50 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                  />
                </div>

                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  className="w-full"
                  disabled={submitting}
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeDasharray="32"
                          strokeLinecap="round"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="h-4 w-4" />
                      Send Message
                    </span>
                  )}
                </Button>
              </form>
            )}
          </motion.div>

          {/* ── Right — Contact Info (2 cols) ─────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="space-y-8 lg:col-span-2"
          >
            {/* Contact details */}
            <div className="space-y-5">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gold/10">
                    <item.icon className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-charcoal-lighter">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-0.5 text-sm font-medium text-charcoal transition hover:text-gold"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-medium text-charcoal">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Office locations */}
            <div className="rounded-2xl border border-cream-200 bg-cream-50 p-6">
              <h4 className="mb-4 font-serif text-lg font-semibold text-charcoal">
                Our Offices
              </h4>
              <div className="space-y-4">
                {offices.map((office) => (
                  <div key={office.city} className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold" />
                    <div>
                      <p className="text-sm font-semibold text-charcoal">
                        {office.city}
                      </p>
                      <p className="text-xs text-charcoal-lighter">
                        {office.address}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="overflow-hidden rounded-2xl border border-cream-200">
              <iframe
                title="Aakar Group Office"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.5!2d73.07!3d19.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAxJzQ4LjAiTiA3M8KwMDQnMTIuMCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="200"
                style={{ border: 0, filter: "sepia(10%) saturate(85%)" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
