import {
    BookOpen,
    Briefcase,
    FileTerminal,
    FolderOpen,
    GraduationCap,
    House,
    Mail,
    Menu,
    User,
    Wrench,
    X,
} from "lucide-react";
import { useState, useEffect } from "react";
import Dock, { type DockItemData } from "@/components/Dock";

const NavBar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");

    useEffect(() => {
        const sectionIds = ["hero", "about", "skills", "projects", "experience", "education", "certifications", "terminal", "contact"];
        const handleScroll = () => {
            const scrollPos = window.scrollY + window.innerHeight * 0.35;
            for (let i = sectionIds.length - 1; i >= 0; i--) {
                const el = document.getElementById(sectionIds[i]);
                if (el && el.offsetTop <= scrollPos) {
                    setActiveSection(sectionIds[i]);
                    break;
                }
            }
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        setMenuOpen(false);
    };

    const items: DockItemData[] = [
        { icon: <House size={20} />, label: "Home", active: activeSection === "hero", onClick: () => scrollTo("hero") },
        { icon: <User size={20} />, label: "About", active: activeSection === "about", onClick: () => scrollTo("about") },
        { icon: <Wrench size={20} />, label: "Skills", active: activeSection === "skills", onClick: () => scrollTo("skills") },
        { icon: <FolderOpen size={20} />, label: "Projects", active: activeSection === "projects", onClick: () => scrollTo("projects") },
        { icon: <Briefcase size={20} />, label: "Experience", active: activeSection === "experience", onClick: () => scrollTo("experience") },
        { icon: <BookOpen size={20} />, label: "Education", active: activeSection === "education", onClick: () => scrollTo("education") },
        { icon: <GraduationCap size={20} />, label: "Credentials", active: activeSection === "certifications", onClick: () => scrollTo("certifications") },
        { icon: <FileTerminal size={20} />, label: "Terminal", active: activeSection === "terminal", onClick: () => scrollTo("terminal") },
        { icon: <Mail size={20} />, label: "Contact", active: activeSection === "contact", onClick: () => scrollTo("contact") },
    ];

    const mobileLinks = [
        { label: "Home", id: "hero" },
        { label: "About", id: "about" },
        { label: "Skills", id: "skills" },
        { label: "Projects", id: "projects" },
        { label: "Experience", id: "experience" },
        { label: "Education", id: "education" },
        { label: "Credentials", id: "certifications" },
        { label: "Terminal", id: "terminal" },
        { label: "Contact", id: "contact" },
    ];

    return (
        <>
            <nav className="fixed bottom-0 left-0 right-0 z-50 hidden pointer-events-none md:block h-24">
                <Dock
                    items={items}
                    baseItemSize={52}
                    magnification={86}
                    panelHeight={74}
                    accentColor="#22c55e"
                    badgeColor="#ef4444"
                    position="bottom"
                    distance={200}
                    gap={12}
                    roundness={0.5}
                    bounce
                    autoHide={false}
                    tiles
                    showLabels
                    showIndicators
                    showBadges={false}
                    className="pointer-events-auto"
                />
            </nav>

            <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-background/90 px-4 py-3 backdrop-blur-md md:hidden">
                <div className="mx-auto flex max-w-6xl items-center justify-between">
                    <button
                        type="button"
                        onClick={() => scrollTo("hero")}
                        className="text-xs font-semibold tracking-[0.18em] text-terminal-green"
                    >
                        SABARIVASAN
                    </button>

                    <button
                        type="button"
                        aria-label={menuOpen ? "Close mobile menu" : "Open mobile menu"}
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 text-foreground"
                    >
                        {menuOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>

                {menuOpen && (
                    <div className="mx-auto mt-3 grid max-w-6xl grid-cols-2 gap-2 pb-1">
                        {mobileLinks.map((link) => (
                            <button
                                key={link.id}
                                type="button"
                                onClick={() => scrollTo(link.id)}
                                className="rounded-md border border-white/10 bg-card px-3 py-2 text-left text-xs tracking-widest text-muted-foreground transition-colors hover:border-terminal-green/40 hover:text-terminal-green"
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>
                )}
            </nav>
        </>
    );
};

export default NavBar;
