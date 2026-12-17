import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { useLocale } from "@/i18n/locale";
import { useRegisterSection } from "@/context/SceneProgressContext";
import { SOCIAL_LINKS } from "@/lib/social";
import { gsap, prefersReducedMotion, PLAY_ONCE } from "@/lib/gsapSafe";

const Contact = () => {
  const { messages, locale } = useLocale();
  const register = useRegisterSection("contact");
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const setRefs = (el: HTMLElement | null) => {
    sectionRef.current = el;
    register(el);
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: PLAY_ONCE,
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [messages.contact]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 3000);
    }, 1200);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const c = messages.contact;
  const labelClass =
    locale === "ar"
      ? "mb-2 block text-sm font-medium text-ink-muted"
      : "mb-2 block text-sm font-medium uppercase tracking-wider text-ink-muted";

  return (
    <section
      ref={setRefs}
      id="contact"
      className="relative z-10 min-h-screen w-full py-24 lg:py-32"
    >
      <div className="section-padding relative z-10 mx-auto max-w-[1800px]">
        <div className="mb-14 text-center">
          <h2 className="heading-lg inline-block text-ink">
            {c.titleLine1}
            <span className="block text-arch">{c.titleLine2}</span>
          </h2>
          <div className="accent-underline" />
          <p className="mx-auto mt-6 max-w-2xl text-ink-secondary">{c.intro}</p>
        </div>

        <div
          ref={cardRef}
          className="card-glass mx-auto grid max-w-5xl gap-10 rounded-2xl p-6 lg:grid-cols-2 lg:gap-14 lg:p-10"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className={labelClass}>
                {c.name}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-elevated/60 px-4 py-3 text-ink outline-none transition focus:border-cyan"
                placeholder={c.placeholderName}
              />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>
                {c.email}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-elevated/60 px-4 py-3 text-ink outline-none transition focus:border-cyan"
                placeholder={c.placeholderEmail}
              />
            </div>
            <div>
              <label htmlFor="message" className={labelClass}>
                {c.message}
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full resize-none rounded-lg border border-white/10 bg-elevated/60 px-4 py-3 text-ink outline-none transition focus:border-cyan"
                placeholder={c.placeholderMessage}
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="animate-pulse">{c.sending}</span>
              ) : submitted ? (
                <span className="text-emerald-300">{c.sent}</span>
              ) : (
                <>
                  {c.send}
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-arch/30 bg-arch/10">
                <MapPin className="h-5 w-5 text-arch" />
              </div>
              <div>
                <h3 className="font-semibold text-ink">{c.location}</h3>
                <p className="text-ink-secondary">{c.locationValue}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-ink">{c.connectHeading}</h3>
              <a
                href={SOCIAL_LINKS.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 group-hover:border-arch/50">
                  <Linkedin className="h-5 w-5 text-arch" />
                </div>
                <div>
                  <p className="text-ink group-hover:text-arch">LinkedIn</p>
                  <p className="text-sm text-ink-muted">
                    {SOCIAL_LINKS.linkedin.handle}
                  </p>
                </div>
              </a>
              <a
                href={SOCIAL_LINKS.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 group-hover:border-cyan/50">
                  <Github className="h-5 w-5 text-accent-cyan" />
                </div>
                <div>
                  <p className="text-ink group-hover:text-accent-cyan">GitHub</p>
                  <p className="text-sm text-ink-muted">
                    {SOCIAL_LINKS.github.handle}
                  </p>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10">
                  <Mail className="h-5 w-5 text-accent-amber" />
                </div>
                <div>
                  <p className="text-ink">{c.emailLabel}</p>
                  <p className="text-sm text-ink-muted">
                    {SOCIAL_LINKS.email.handle}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border-s-4 border-s-arch bg-elevated/50 p-5">
              <h3 className="mb-2 font-semibold text-ink">
                {c.availabilityTitle}
              </h3>
              <p className="text-sm text-ink-secondary">{c.availabilityBody}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
