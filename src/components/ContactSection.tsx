import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import BlurText from "@/components/BlurText";
import FoldSend from "@/components/FoldSend";
import { toast } from "@/components/ui/sonner";

const ContactSection = () => {
  const ref = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [focused, setFocused] = useState<string | null>(null);
  const gmailComposeBase = "https://mail.google.com/mail/?view=cm&fs=1&to=sabarivasan1239@gmail.com";
  const formspreeEndpoint = "https://formspree.io/f/xjkrokoj";

  const socialLinks = [
    { label: "GitHub", href: "https://github.com/Sabari-Vasan-SM", icon: Github },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sabarivasan-s-m-b10229255/", icon: Linkedin },
    { label: "Email", href: gmailComposeBase, icon: Mail },
    { label: "Chat on WhatsApp", href: "https://wa.me/919677465071", icon: MessageCircle },
  ];

  const sendMessage = async () => {
    if (formRef.current && !formRef.current.reportValidity()) {
      throw new Error("Please complete all required fields.");
    }

    const response = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        message: formData.message,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to send message");
    }

    toast.success("Hola, your message has been sent to Sabarivasan. Kindly wait for his response.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-12 md:py-24 px-4 md:px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p
            className="text-terminal-dim text-xs tracking-widest mb-2 section-tag cursor-target inline-block"
            data-cursor-label="SECTION: CONTACT"
          >
            <span className="text-terminal-green">~/</span>contact
          </p>
          <BlurText
            text="Get In Touch"
            as="h2"
            effect="blur"
            animateBy="words"
            direction="top"
            delay={120}
            stepDuration={0.35}
            blur={10}
            distance={40}
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 md:mb-10 text-foreground"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="terminal-border rounded-2xl bg-card p-4 md:p-8"
        >
          <div className="grid md:grid-cols-2 gap-5 md:gap-8 items-stretch">
            {/* Left: Info, Compact Map Card, & Socials */}
            <div className="flex flex-col justify-between space-y-3 md:space-y-4 h-full">
              <div className="space-y-3 md:space-y-4">
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  Have a project in mind? Let's discuss how I can help bring your ideas to life.
                </p>

                <div className="space-y-2 md:space-y-3">
                  {[
                    { label: "Email", value: "sabarivasan1239@gmail.com", href: gmailComposeBase, newTab: true },
                    { label: "Phone", value: "+91 9677465071", href: "tel:+919677465071" },
                    { label: "Location", value: "Erode, Tamil Nadu, India", href: "https://maps.app.goo.gl/vSiffgvVwarVHw4P6", newTab: true },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="p-2.5 md:p-3.5 terminal-border rounded-xl bg-background/60 hover:border-terminal-green/40 transition-colors"
                    >
                      <span className="text-[10px] text-terminal-dim tracking-widest uppercase block mb-0.5 md:mb-1">
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.newTab ? "_blank" : undefined}
                          rel={item.newTab ? "noopener noreferrer" : undefined}
                          className="text-xs md:text-sm text-terminal-green hover:text-glow transition-all cursor-pointer"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-xs md:text-sm text-foreground">{item.value}</span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Compact Map Card above Connect */}
                <div className="terminal-border rounded-xl bg-background/60 overflow-hidden">
                  <div className="flex items-center justify-between gap-2 px-3 py-1.5 md:px-3.5 md:py-2 border-b border-border bg-secondary/30">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <MapPin size={12} className="text-terminal-green shrink-0" />
                      <span className="text-[11px] font-semibold text-foreground truncate">
                        Erode, Tamil Nadu
                      </span>
                    </div>

                    <a
                      href="https://maps.app.goo.gl/vSiffgvVwarVHw4P6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] text-terminal-green hover:underline shrink-0 cursor-pointer"
                    >
                      Maps
                      <ExternalLink size={10} />
                    </a>
                  </div>

                  <div className="relative h-24 md:h-36 w-full bg-background">
                    <iframe
                      title="Location Map - Erode, Tamil Nadu, India"
                      src="https://www.google.com/maps?q=Erode,+Tamil+Nadu,+India&output=embed"
                      className="h-full w-full border-0 grayscale invert-[0.92] contrast-[0.9] opacity-90 hover:opacity-100 transition-opacity"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>

              <div className="pt-0.5 md:pt-1">
                <p className="text-[10px] text-terminal-dim tracking-widest uppercase mb-2 md:mb-3">
                  Connect
                </p>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 md:gap-2 px-2.5 py-1.5 md:px-3 md:py-2 terminal-border rounded-lg bg-background/60 hover:border-terminal-green/40 hover:bg-terminal-green/10 transition-all cursor-pointer"
                      >
                        <span className="inline-flex h-6 w-6 md:h-7 md:w-7 items-center justify-center rounded-md border border-terminal-green/35 bg-background text-terminal-green">
                          <Icon size={13} />
                        </span>
                        <span className="text-[11px] md:text-xs text-muted-foreground">{social.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Full-Height Terminal-style form */}
            <form
              ref={formRef}
              onSubmit={(e) => e.preventDefault()}
              className="h-full p-4 md:p-6 terminal-border rounded-xl bg-background/60 flex flex-col justify-between"
            >
              <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3.5 pb-2.5 md:mb-5 md:pb-3 border-b border-border">
                  <div className="w-2.5 h-2.5 rounded-full bg-terminal-red/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-terminal-amber/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-terminal-green/60" />
                  <span className="text-[10px] text-muted-foreground ml-2">send_message.sh</span>
                </div>

                {["name", "email", "message"].map((field) => (
                  <div key={field} className={field === "message" ? "mb-3.5 md:mb-5 flex-1 flex flex-col" : "mb-3 md:mb-4"}>
                    <label className="text-[10px] text-terminal-dim tracking-widest uppercase block mb-1.5 md:mb-2">
                      <span className="text-terminal-green">$</span> {field}
                    </label>
                    {field === "message" ? (
                      <textarea
                        rows={4}
                        value={formData[field as keyof typeof formData]}
                        onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                        onFocus={() => setFocused(field)}
                        onBlur={() => setFocused(null)}
                        className={`w-full flex-1 min-h-[88px] md:min-h-[150px] rounded-lg bg-background p-2.5 md:p-3 text-xs md:text-sm text-foreground outline-none transition-all resize-none ${focused === field ? "terminal-border border-terminal-green/40" : "terminal-border"
                          }`}
                        required
                      />
                    ) : (
                      <input
                        type={field === "email" ? "email" : "text"}
                        value={formData[field as keyof typeof formData]}
                        onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                        onFocus={() => setFocused(field)}
                        onBlur={() => setFocused(null)}
                        className={`w-full rounded-lg bg-background p-2.5 md:p-3 text-xs md:text-sm text-foreground outline-none transition-all ${focused === field ? "terminal-border border-terminal-green/40" : "terminal-border"
                          }`}
                        required
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="w-full pt-1">
                <FoldSend
                  onSend={sendMessage}
                  onError={() => toast.error("Please fill all fields and try again.")}
                  label="Send message"
                  pendingLabel="Sending"
                  successLabel="Sent"
                  retryLabel="Try again"
                  background="#242426"
                  color="#fafafa"
                  successColor="#8cd8b6"
                  errorColor="#f29b91"
                  width="100%"
                  height={44}
                  radius={12}
                  foldDuration={480}
                  flightDuration={570}
                  resetDelay={1700}
                />
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
