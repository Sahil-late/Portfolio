'use client';
import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "../../lib/constants";

const navLinks = [
    { label: "Work", id: "work" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
];

export function Navbar() {
    const [activeSection, setActiveSection] = useState<string>("");
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const sections = navLinks
            .map((link) => document.getElementById(link.id))
            .filter((section): section is HTMLElement => section !== null);

        const handleScroll = () => {
            setScrolled(window.scrollY > 16);

            const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
            const activeSection = sections
                .filter((section) => section.getBoundingClientRect().top <= headerHeight)
                .sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0];

            setActiveSection((current) => current === activeSection?.id ? current : activeSection?.id ?? "");
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    const scrollToSection = (id: string | null) => {
        const section = id ? document.getElementById(id) : null;
        const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 0;

        window.scrollTo({
            top: section
                ? window.scrollY + section.getBoundingClientRect().top - headerHeight
                : 0,
            behavior: "smooth",
        });
        setMobileOpen(false);
    };

    return (
        <header className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-6">
            <div className="mx-auto max-w-6xl">
                <nav
                    aria-label="Primary"
                    className={`relative flex items-center justify-between gap-4 rounded-full border px-3 py-2.5 transition-all duration-300 sm:px-4 ${scrolled
                            ? "border-white/15 bg-[#0e0e0e]/90 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl"
                            : "border-white/10 bg-[#0e0e0e]/70 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md"
                        }`}
                >
                    {/* Brand */}
                    <button
                        type="button"
                        onClick={() => scrollToSection(null)}
                        className="group flex items-center gap-3 rounded-full border-0 bg-transparent pr-2 text-left font-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F467]/70"
                    >
                        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/5 transition-all duration-300 group-hover:scale-105 group-hover:border-[#C5F467]/70 group-hover:shadow-[0_0_16px_rgba(197,244,103,0.28)]">
                            <Image
                                src="/navbar/logo.svg"
                                alt={`${siteConfig.name} logo`}
                                fill
                                className="object-cover p-0.5"
                                priority
                            />
                        </div>

                        <div className="flex flex-col leading-none">
                            <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-tight text-white transition-colors group-hover:text-[#C5F467] sm:text-base">
                                {siteConfig.name}
                            </span>
                            <span className="mt-0.5 hidden items-center gap-1.5 text-[11px] text-zinc-400 sm:flex">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#C5F467]" />
                                {siteConfig.role}
                            </span>
                        </div>
                    </button>

                    {/* Desktop Navigation Pill */}
                    <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <button
                                    key={link.id}
                                    type="button"
                                    onClick={() => scrollToSection(link.id)}
                                    className={`relative flex items-center rounded-full border-0 px-4 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F467]/70 ${isActive
                                            ? "bg-white/10 text-white shadow-inner"
                                            : "bg-transparent text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                                        }`}
                                >
                                    <span
                                        className={`h-1.5 rounded-full bg-[#C5F467] transition-all duration-200 ${isActive
                                                ? "mr-2 w-1.5 opacity-100 shadow-[0_0_8px_#C5F467]"
                                                : "mr-0 w-0 opacity-0"
                                            }`}
                                    />
                                    <span>{link.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right CTA & Mobile Menu Toggle */}
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => scrollToSection("contact")}
                            className="group hidden items-center gap-1.5 rounded-full border-0 bg-[#C5F467] px-4 py-2 text-xs font-semibold text-black transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(197,244,103,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:inline-flex sm:text-sm"
                        >
                            <span>Let&apos;s talk</span>
                            <ArrowUpRight
                                size={16}
                                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </button>

                        <button
                            type="button"
                            onClick={() => setMobileOpen((prev) => !prev)}
                            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                            aria-expanded={mobileOpen}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F467]/70 md:hidden"
                        >
                            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                        </button>
                    </div>
                </nav>

                {/* Mobile Dropdown Panel */}
                {mobileOpen && (
                    <div className="mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#121212]/95 p-3 shadow-[0_16px_40px_rgba(0,0,0,0.7)] backdrop-blur-xl md:hidden ">
                        <div className="flex flex-col gap-1">
                            {navLinks.map((link) => {
                                const isActive = activeSection === link.id;
                                return (
                                    <button
                                        key={link.id}
                                        type="button"
                                        onClick={() => scrollToSection(link.id)}
                                        className={`flex items-center justify-between rounded-xl border-0 px-4 py-3 text-left text-sm font-medium transition-colors ${isActive
                                                ? "bg-white/10 text-white"
                                                : "bg-transparent text-zinc-300 hover:bg-white/[0.05] hover:text-white"
                                            }`}
                                    >
                                        <span>{link.label}</span>
                                        <span
                                            className={`h-2 w-2 rounded-full transition-opacity ${isActive ? "bg-[#C5F467] opacity-100" : "opacity-0"
                                                }`}
                                        />
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-3 border-t border-white/10 pt-3">
                            <button
                                type="button"
                                onClick={() => scrollToSection("contact")}
                                className="flex w-full items-center justify-center gap-2 rounded-xl border-0 bg-[#C5F467] px-4 py-3 text-sm font-semibold text-black transition-transform active:scale-[0.98]"
                            >
                                Let&apos;s talk <ArrowUpRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
