import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Twitter,
} from 'lucide-react';
import { useLocale } from '@/i18n/locale';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const { messages } = useLocale();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        },
      );

      gsap.fromTo(
        formRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        },
      );

      gsap.fromTo(
        infoRef.current,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        },
      );

      const socials = infoRef.current?.querySelectorAll('.social-link');
      if (socials) {
        gsap.fromTo(
          socials,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.1,
            scrollTrigger: {
              trigger: infoRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [messages.contact]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const c = messages.contact;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen w-full py-24 lg:py-32 bg-[#050505]"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-red-950/10 via-transparent to-transparent" />

      <div className="absolute top-1/4 left-0 w-px h-64 bg-gradient-to-b from-transparent via-red-600/30 to-transparent" />
      <div className="absolute bottom-1/4 right-0 w-px h-64 bg-gradient-to-b from-transparent via-red-600/30 to-transparent" />

      <div className="relative z-10 section-padding max-w-[1800px] mx-auto">
        <div className="text-center mb-16 lg:mb-24">
          <h2 ref={titleRef} className="heading-lg text-white inline-block">
            {c.titleLine1}
            <span className="block text-red-600">{c.titleLine2}</span>
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mt-6" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">{c.intro}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider"
              >
                {c.name}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-[#0a0a0a] border border-gray-800 text-white px-4 py-4 focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600 transition-all duration-300"
                placeholder={c.placeholderName}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider"
              >
                {c.email}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-[#0a0a0a] border border-gray-800 text-white px-4 py-4 focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600 transition-all duration-300"
                placeholder={c.placeholderEmail}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider"
              >
                {c.message}
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full bg-[#0a0a0a] border border-gray-800 text-white px-4 py-4 focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600 transition-all duration-300 resize-none"
                placeholder={c.placeholderMessage}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="animate-pulse">{c.sending}</span>
              ) : submitted ? (
                <span className="text-green-400">{c.sent}</span>
              ) : (
                <>
                  {c.send}
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div ref={infoRef} className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-red-950/50 border border-red-600/30 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">{c.location}</h3>
                <p className="text-gray-400">{c.locationValue}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-white font-semibold uppercase tracking-wider">
                {c.connectHeading}
              </h3>

              <a
                href="https://linkedin.com/in/maladeeb"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-red-950/50 border border-red-600/30 flex items-center justify-center group-hover:bg-red-600/20 group-hover:border-red-600/50 transition-all duration-300">
                  <Linkedin className="w-5 h-5 text-red-500 group-hover:text-red-400" />
                </div>
                <div>
                  <p className="text-white group-hover:text-red-400 transition-colors">
                    LinkedIn
                  </p>
                  <p className="text-gray-500 text-sm">/in/maladeeb</p>
                </div>
              </a>

              <a
                href="https://github.com/mohammedabuain"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-red-950/50 border border-red-600/30 flex items-center justify-center group-hover:bg-red-600/20 group-hover:border-red-600/50 transition-all duration-300">
                  <Github className="w-5 h-5 text-red-500 group-hover:text-red-400" />
                </div>
                <div>
                  <p className="text-white group-hover:text-red-400 transition-colors">
                    GitHub
                  </p>
                  <p className="text-gray-500 text-sm">/mohammedabuain</p>
                </div>
              </a>

              <a
                href="https://twitter.com/maladeeb"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-red-950/50 border border-red-600/30 flex items-center justify-center group-hover:bg-red-600/20 group-hover:border-red-600/50 transition-all duration-300">
                  <Twitter className="w-5 h-5 text-red-500 group-hover:text-red-400" />
                </div>
                <div>
                  <p className="text-white group-hover:text-red-400 transition-colors">
                    Twitter
                  </p>
                  <p className="text-gray-500 text-sm">@maladeeb</p>
                </div>
              </a>

              <div className="social-link flex items-center gap-4 group">
                <div className="w-12 h-12 bg-red-950/50 border border-red-600/30 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <p className="text-white">{c.emailLabel}</p>
                  <p className="text-gray-500 text-sm">hello@mohammedaladeeb.com</p>
                </div>
              </div>
            </div>

            <div className="card-dark p-6 border-s-4 border-s-red-600">
              <h3 className="text-white font-semibold mb-2">{c.availabilityTitle}</h3>
              <p className="text-gray-400 text-sm">{c.availabilityBody}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
