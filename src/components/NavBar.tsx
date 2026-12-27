import {
    Briefcase,
    FolderOpen,
    GitPullRequest,
    GraduationCap,
    House,
    Mail,
    Search,
    User,
    Wrench,
    X,
} from "lucide-react";
import { useState, useEffect, useRef, useMemo } from "react";
import GlassSurface, { GlassGroup, GlassLens } from "@/components/GlassSurface";
import { useIsMobile } from "@/hooks/use-mobile";

const navItems = [
    { id: "hero", label: "Home", icon: House },
    { id: "about", label: "About", icon: User },
    { id: "skills", label: "Skills", icon: Wrench },
    { id: "projects", label: "Works", icon: FolderOpen },
    { id: "open-source", label: "OSS", icon: GitPullRequest },
    { id: "experience", label: "Journey", icon: Briefcase },
    { id: "certifications", label: "Creds", icon: GraduationCap },
    { id: "contact", label: "Contact", icon: Mail },
];

const mobileNavIds = new Set(["hero", "projects", "experience", "contact"]);
const mobileSectionMap: Record<string, string> = {
    hero: "hero",
    about: "hero",
    skills: "hero",
    projects: "projects",
    "open-source": "projects",
    experience: "experience",
    education: "experience",
    certifications: "experience",
    contact: "contact",
};

const searchEntries = [
    { title: "Home", category: "Section", keywords: "hero intro full stack ai integration", targetId: "hero" },
    { title: "About Me", category: "Section", keywords: "bio summary developer stack", targetId: "about" },
    { title: "Technical Skills", category: "Section", keywords: "rag langchain mcp react typescript python kotlin", targetId: "skills" },
    { title: "My Works", category: "Section", keywords: "projects portfolio apps", targetId: "projects" },
    { title: "Fridayy — Zero-Rewrite MCP Bridge", category: "Project", keywords: "mcp typescript ai orchestration", targetId: "projects" },
    { title: "Athena — Project Intelligence", category: "Project", keywords: "knowledge graph mcp rag codebase", targetId: "projects" },
    { title: "DuoKit — iPhone Duo AI Skills", category: "Project", keywords: "iphone duo foldable ios 27.1 swift flutter claude skills", targetId: "projects" },
    { title: "Aither Share — WebRTC P2P Transfer", category: "Project", keywords: "aither webrtc opfs p2p file share local", targetId: "projects" },
    { title: "KuralBot — Thirukkural Flutter App", category: "Project", keywords: "kuralbot flutter dart riverpod sqlite thirukkural", targetId: "projects" },
    { title: "Project ECLIPSE — Wireless Android Desktop", category: "Project", keywords: "eclipse rust quic tls android mirroring flutter macos", targetId: "projects" },
    { title: "Open Source Contributions", category: "Section", keywords: "pull requests pr echo ente spartanport", targetId: "open-source" },
    { title: "Echo Music (Android / Kotlin)", category: "Open Source", keywords: "5 merged prs jetpack compose trackmatcher", targetId: "open-source" },
    { title: "Ente Photos (ente/ente)", category: "Open Source", keywords: "indexeddb v8 oom fileprovider vitest flutter", targetId: "open-source" },
    { title: "SpartanPort (C++ / Vulkan)", category: "Open Source", keywords: "9 merged prs shader gpu vram audio", targetId: "open-source" },
    { title: "Professional Journey", category: "Section", keywords: "harvee designs internpe nxt gen experience", targetId: "experience" },
    { title: "Education", category: "Section", keywords: "sslc hslc diploma btech kongu engineering", targetId: "education" },
    { title: "Certifications", category: "Section", keywords: "mongodb gemini anthropic aws react flutter", targetId: "certifications" },
    { title: "Get In Touch", category: "Section", keywords: "contact email phone whatsapp map erode", targetId: "contact" },
];

const NavBar = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [searchOpen, setSearchOpen] = useState(false);
    const [query, setQuery] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);
    const isMobile = useIsMobile();

    const visibleItems = useMemo(
        () => (isMobile ? navItems.filter((item) => mobileNavIds.has(item.id)) : navItems),
        [isMobile],
    );

    useEffect(() => {
        const trackIds = ["hero", "about", "skills", "projects", "open-source", "experience", "education", "certifications", "contact"];

        const handleScroll = () => {
            const scrollPos = window.scrollY + window.innerHeight * 0.35;

            for (let i = trackIds.length - 1; i >= 0; i--) {
                const el = document.getElementById(trackIds[i]);
                if (el && el.offsetTop <= scrollPos) {
                    const mappedId = isMobile
                        ? mobileSectionMap[trackIds[i]]
                        : trackIds[i] === "education"
                            ? "experience"
                            : trackIds[i];
                    const idx = visibleItems.findIndex((item) => item.id === mappedId);
                    if (idx !== -1) setActiveIndex(idx);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isMobile, visibleItems]);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setSearchOpen((prev) => !prev);
            } else if (e.key === "Escape" && searchOpen) {
                setSearchOpen(false);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [searchOpen]);

    useEffect(() => {
        if (searchOpen) {
            setQuery("");
            window.setTimeout(() => inputRef.current?.focus(), 40);
        }
    }, [searchOpen]);

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const handleSelect = (idx: number) => {
        const target = visibleItems[idx];
        if (!target) return;
        setActiveIndex(idx);
        scrollTo(target.id);
    };

    const filteredResults = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return searchEntries;
        return searchEntries.filter(
            (entry) =>
                entry.title.toLowerCase().includes(q) ||
                entry.category.toLowerCase().includes(q) ||
                entry.keywords.toLowerCase().includes(q),
        );
    }, [query]);

    const iconSize = isMobile ? 16 : 17;

    return (
        <>
            <nav
                aria-label="Primary"
                className="fixed bottom-3 md:bottom-5 left-0 right-0 z-50 flex justify-center px-3 pointer-events-none"
            >
                <GlassGroup
                    merge={3}
                    frost={12}
                    tint="#141418"
                    tintOpacity={0.72}
                    refraction={1}
                    depth={20}
                    zoom={1}
                    dispersion={0.15}
                    shine={1}
                    lightAngle={0}
                    shadow={0.5}
                    saturation={1.1}
                    brightness={1}
                    elasticity={1}
                    followPointer={false}
                    adaptive={false}
                    className="pointer-events-auto"
                    style={{ display: "flex", alignItems: "center", gap: isMobile ? 8 : 12 }}
                >
                    <GlassSurface
                        width={isMobile ? "min(70vw, 248px)" : 560}
                        height={isMobile ? 54 : 62}
                        borderRadius={31}
                        tint="#141418"
                        tintOpacity={0.72}
                        adaptive={false}
                    >
                        <div
                            role="tablist"
                            aria-label="Sections"
                            className="flex items-center w-full h-full px-1.5"
                        >
                            {visibleItems.map((item, idx) => {
                                const Icon = item.icon;
                                const active = activeIndex === idx;
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={active}
                                        aria-label={item.label}
                                        title={item.label}
                                        onClick={() => handleSelect(idx)}
                                        className={`flex-1 h-[calc(100%-8px)] flex flex-col items-center justify-center gap-0.5 rounded-full bg-transparent border-0 cursor-pointer transition-colors ${
                                            active
                                                ? "text-terminal-green"
                                                : "text-white/65 hover:text-white"
                                        }`}
                                    >
                                        <Icon size={iconSize} strokeWidth={active ? 2.25 : 1.8} />
                                        {!isMobile && (
                                            <span className="text-[10px] font-medium leading-none tracking-tight">
                                                {item.label}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                        <GlassLens
                            value={activeIndex}
                            onChange={handleSelect}
                            tint="rgba(255, 255, 255, 0.14)"
                            vibrant
                        />
                    </GlassSurface>

                    <GlassSurface
                        width={isMobile ? 54 : 62}
                        height={isMobile ? 54 : 62}
                        borderRadius={31}
                        tint="#141418"
                        tintOpacity={0.72}
                        adaptive={false}
                    >
                        <button
                            type="button"
                            onClick={() => setSearchOpen(true)}
                            aria-label="Search portfolio"
                            title="Search (⌘K)"
                            className="w-full h-full flex items-center justify-center rounded-full bg-transparent border-0 text-white/80 hover:text-terminal-green cursor-pointer transition-colors"
                        >
                            <Search size={isMobile ? 18 : 20} strokeWidth={2} />
                        </button>
                    </GlassSurface>
                </GlassGroup>
            </nav>

            {searchOpen && (
                <div
                    className="fixed inset-0 z-[60] flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/45 backdrop-blur-[2px]"
                    onClick={() => setSearchOpen(false)}
                >
                    <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[520px] flex justify-center">
                        <GlassSurface
                            width="min(92vw, 520px)"
                            height={isMobile ? 340 : 380}
                            borderRadius={28}
                            tint="#141418"
                            tintOpacity={0.76}
                            frost={14}
                            refraction={1}
                            depth={20}
                            zoom={1}
                            dispersion={0.15}
                            shine={1}
                            lightAngle={0}
                            shadow={0.55}
                            saturation={1.1}
                            brightness={1}
                            elasticity={0.4}
                            followPointer={false}
                            adaptive={false}
                        >
                            <div className="w-full h-full flex flex-col">
                                <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-white/15 shrink-0">
                                    <Search size={16} className="text-terminal-green shrink-0" />
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                        placeholder="Search sections, projects, open source..."
                                        className="flex-1 bg-transparent text-sm text-white placeholder:text-white/45 outline-none"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setSearchOpen(false)}
                                        aria-label="Close search"
                                        className="p-1 rounded-full text-white/60 hover:text-white cursor-pointer transition-colors"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>

                                <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
                                    {filteredResults.length === 0 ? (
                                        <p className="px-3 py-8 text-center text-xs text-white/55">
                                            No matching sections or projects found.
                                        </p>
                                    ) : (
                                        filteredResults.map((entry) => (
                                            <button
                                                key={`${entry.category}-${entry.title}`}
                                                type="button"
                                                onClick={() => {
                                                    setSearchOpen(false);
                                                    scrollTo(entry.targetId);
                                                }}
                                                className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-white/10 transition-colors cursor-pointer"
                                            >
                                                <span className="text-xs sm:text-sm font-medium text-white truncate">
                                                    {entry.title}
                                                </span>
                                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-terminal-green uppercase tracking-wider shrink-0">
                                                    {entry.category}
                                                </span>
                                            </button>
                                        ))
                                    )}
                                </div>
                            </div>
                        </GlassSurface>
                    </div>
                </div>
            )}
        </>
    );
};

export default NavBar;
