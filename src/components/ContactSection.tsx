import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Linkedin, Mail, MapPin } from "lucide-react";
import ScrollFloat from "@/components/ScrollFloat";
import PixelCard from "@/components/PixelCard";
import { toast } from "@/components/ui/sonner";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [focused, setFocused] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const gmailComposeBase = "https://mail.google.com/mail/?view=cm&fs=1&to=sabarivasan1239@gmail.com";
  const formspreeEndpoint = "https://formspree.io/f/xjkrokoj";

  const socialLinks = [
    { label: "GitHub", href: "https://github.com/Sabari-Vasan-SM", icon: Github },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sabarivasan-s-m-b10229255/", icon: Linkedin },
    { label: "Email", href: gmailComposeBase, icon: Mail },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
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
    } catch {
      toast.error("Message could not be sent. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p
            className="text-terminal-dim text-xs tracking-widest mb-2 section-tag cursor-target inline-block"
            data-cursor-label="SECTION: CONTACT"
          >
            <span className="text-terminal-green">~/</span>contact
          </p>
          <ScrollFloat
            containerClassName="text-3xl md:text-4xl font-bold mb-10 text-foreground cursor-target"
            data-cursor-label="GET IN TOUCH"
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
          >
            Get In Touch
          </ScrollFloat>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <PixelCard
            colors={["#f8fafc", "#f1f5f9", "#cbd5e1"]}
            glowColor="#cbd5e1"
            shape="square"
            origin="center"
            gap={5}
            pixelSize={2}
            speed={35}
            revealDuration={600}
            spotlight={0.5}
            glow={0.5}
            opacity={0.35}
            fade={0.7}
            trigger="hover"
            radius={24}
            clickPulse
            intro
            theme="dark"
            className="w-full h-auto block select-text"
            style={{ width: "100%", height: "auto", display: "block" }}
          >
            <div className="p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-8 items-stretch">
                {/* Left: Info, Compact Map Card, & Socials */}
                <div className="flex flex-col justify-between space-y-4 h-full">
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Have a project in mind? Let's discuss how I can help bring your ideas to life.
                    </p>

                    <div className="space-y-3">
                      {[
                        { label: "Email", value: "sabarivasan1239@gmail.com", href: gmailComposeBase, newTab: true },
                        { label: "Phone", value: "+91 9677465071", href: "tel:+919677465071" },
                        { label: "Location", value: "Erode, Tamil Nadu, India", href: "https://maps.app.goo.gl/vSiffgvVwarVHw4P6", newTab: true },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="p-3.5 rounded-xl border border-white/10 bg-background/60 backdrop-blur-sm hover:border-terminal-green/40 transition-colors"
                        >
                          <span className="text-[10px] text-terminal-dim tracking-widest uppercase block mb-1">
                            {item.label}
                          </span>
                          {item.href ? (
                            <a
                              href={item.href}
                              target={item.newTab ? "_blank" : undefined}
                              rel={item.newTab ? "noopener noreferrer" : undefined}
                              className="text-sm text-terminal-green hover:text-glow transition-all cursor-pointer"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <span className="text-sm text-foreground">{item.value}</span>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Compact Map Card above Connect */}
                    <div className="rounded-xl border border-white/10 bg-background/60 overflow-hidden">
                      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-white/10">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <MapPin size={13} className="text-terminal-green shrink-0" />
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

                      <div className="relative h-36 w-full bg-background">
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

                  <div className="pt-1">
                    <p className="text-[10px] text-terminal-dim tracking-widest uppercase mb-3">
                      Connect
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {socialLinks.map((social) => {
                        const Icon = social.icon;

                        return (
                          <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 bg-background/60 backdrop-blur-sm hover:border-terminal-green/40 hover:bg-terminal-green/10 transition-all cursor-pointer"
                          >
                            <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-terminal-green/35 bg-background text-terminal-green">
                              <Icon size={14} />
                            </span>
                            <span className="text-xs text-muted-foreground">{social.label}</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right: Full-Height Terminal-style form */}
                <form
                  onSubmit={handleSubmit}
                  className="h-full p-6 rounded-xl border border-white/10 bg-background/60 backdrop-blur-sm flex flex-col justify-between"
                >
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-5 pb-3 border-b border-white/10">
                      <div className="w-2.5 h-2.5 rounded-full bg-terminal-red/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-terminal-amber/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-terminal-green/60" />
                      <span className="text-[10px] text-muted-foreground ml-2">send_message.sh</span>
                    </div>

                    {["name", "email", "message"].map((field) => (
                      <div key={field} className={field === "message" ? "mb-5 flex-1 flex flex-col" : "mb-4"}>
                        <label className="text-[10px] text-terminal-dim tracking-widest uppercase block mb-2">
                          <span className="text-terminal-green">$</span> {field}
                        </label>
                        {field === "message" ? (
                          <textarea
                            rows={6}
                            value={formData[field as keyof typeof formData]}
                            onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                            onFocus={() => setFocused(field)}
                            onBlur={() => setFocused(null)}
                            className={`w-full flex-1 min-h-[150px] rounded-lg bg-background/80 p-3 text-sm text-foreground outline-none transition-all resize-none border ${focused === field ? "border-terminal-green/50" : "border-white/10"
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
                            className={`w-full rounded-lg bg-background/80 p-3 text-sm text-foreground outline-none transition-all border ${focused === field ? "border-terminal-green/50" : "border-white/10"
                              }`}
                            required
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-lg bg-terminal-green/15 text-terminal-green border border-terminal-green/30 text-sm tracking-widest uppercase hover:bg-terminal-green/25 transition-colors cursor-pointer"
                  >
                    <span className="text-terminal-dim">[</span> {isSubmitting ? "Sending..." : "Execute Send"} <span className="text-terminal-dim">]</span>
                  </motion.button>
                </form>
              </div>
            </div>
          </PixelCard>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
