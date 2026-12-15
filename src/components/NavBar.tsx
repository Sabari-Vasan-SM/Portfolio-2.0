import {
    BookOpen,
    Briefcase,
    FileTerminal,
    FolderOpen,
    GitPullRequest,
    GraduationCap,
    House,
    Mail,
    User,
    Wrench,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Dock, { type DockItemData } from "@/components/Dock";
import { useIsMobile } from "@/hooks/use-mobile";

const NavBar = () => {
    const [activeSection, setActiveSection] = useState("hero");
    const [mobileHidden, setMobileHidden] = useState(false);
    const lastScrollY = useRef(0);
    const isMobile = useIsMobile();

    useEffect(() => {
        const sectionIds = ["hero", "about", "skills", "projects", "open-source", "experience", "education", "certifications", "terminal", "contact"];
        lastScrollY.current = window.scrollY;

        const handleScroll = () => {
            const currentY = window.scrollY;
            const scrollPos = currentY + window.innerHeight * 0.35;
            for (let i = sectionIds.length - 1; i >= 0; i--) {
                const el = document.getElementById(sectionIds[i]);
                if (el && el.offsetTop <= scrollPos) {
                    setActiveSection(sectionIds[i]);
                    break;
                }
            }

            if (isMobile) {
                const delta = currentY - lastScrollY.current;
                if (currentY < 80) {
                    setMobileHidden(false);
                } else if (delta > 8) {
                    setMobileHidden(true);
                } else if (delta < -8) {
                    setMobileHidden(false);
                }
            } else {
                setMobileHidden(false);
            }

            lastScrollY.current = currentY;
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isMobile]);

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const iconSize = isMobile ? 16 : 20;

    const items: DockItemData[] = [
        { icon: <House size={iconSize} />, label: "Home", active: activeSection === "hero", onClick: () => scrollTo("hero") },
        { icon: <User size={iconSize} />, label: "About", active: activeSection === "about", onClick: () => scrollTo("about") },
        { icon: <Wrench size={iconSize} />, label: "Skills", active: activeSection === "skills", onClick: () => scrollTo("skills") },
        { icon: <FolderOpen size={iconSize} />, label: "Projects", active: activeSection === "projects", onClick: () => scrollTo("projects") },
        { icon: <GitPullRequest size={iconSize} />, label: "Open Source", active: activeSection === "open-source", onClick: () => scrollTo("open-source") },
        { icon: <Briefcase size={iconSize} />, label: "Experience", active: activeSection === "experience", onClick: () => scrollTo("experience") },
        { icon: <BookOpen size={iconSize} />, label: "Education", active: activeSection === "education", onClick: () => scrollTo("education") },
        { icon: <GraduationCap size={iconSize} />, label: "Credentials", active: activeSection === "certifications", onClick: () => scrollTo("certifications") },
        { icon: <FileTerminal size={iconSize} />, label: "Terminal", active: activeSection === "terminal", onClick: () => scrollTo("terminal") },
        { icon: <Mail size={iconSize} />, label: "Contact", active: activeSection === "contact", onClick: () => scrollTo("contact") },
    ];

    return (
        <nav
            className={`fixed bottom-0 left-0 right-0 z-50 pointer-events-none h-20 md:h-24 transition-all duration-300 ease-out ${
                isMobile && mobileHidden ? "translate-y-24 opacity-0" : "translate-y-0 opacity-100"
            }`}
        >
            <Dock
                items={items}
                baseItemSize={isMobile ? 32 : 52}
                magnification={isMobile ? 44 : 86}
                panelHeight={isMobile ? 50 : 74}
                accentColor="#22c55e"
                badgeColor="#ef4444"
                position="bottom"
                distance={isMobile ? 110 : 200}
                gap={isMobile ? 4 : 12}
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
    );
};

export default NavBar;
