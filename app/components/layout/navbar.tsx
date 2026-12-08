'use client'
import Link from "next/link";
import Image from 'next/image'
import { useState } from "react";

const navLinks = [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
];

export function Navbar() {
    const [section, setSection] = useState<string>('')
    return (
        <header className="border bg-black border-b border-b-amber-50 h-20 flex justify-center items-center p-2">
            <nav className="container h-full flex w-full items-center justify-between gap-5">
                <Link
                    href="/"
                    className="font-display text-xl font-bold tracking-tight"
                >
                    <div className="logo h-8 w-8 border-2 border-gray-700 rounded-full relative">
                        <Image src={'/navbar/logo.svg'} fill={true} alt="" />
                    </div>
                </Link>

                <div className="flex items-center h-4/5 text-amber-50 w-fit border-2 border-gray-600 text-xs bg-[#0a090a] rounded">
                    {navLinks.map((link) => (
                        <div key={link.label} className="section h-full w-20 flex items-center justify-center flex-col transition-all relative">
                            <div className={` border-gray-600 rounded-full bottom-6  bg-[#0a090a] ${section === link.label ? 'absolute w-9 h-9 border-t-2' : ''} `}>
                                <Image src='/navbar/about.png' fill={true} alt=""/>
                            </div>
                            <button onClick={() => setSection((prev)=>{
                                return prev === link.label ? '' : link.label
                            })} className={`absolute circle w-7 h-7 border-2 border-gray-600 bg-[#2a282e] rounded-full ${section === link.label ? 'bottom-7' : ''} `}></button>
                            <Link
                                href={link.href}
                                className='h-full w-20 flex justify-center'
                            >
                                <div className={`content ${section === link.label ? '' : 'hidden'} underline underline-offset-2 h-fit pt-5 text-gray-300`}>
                                    {link.label}
                                </div>
                            </Link>

                        </div>

                    ))}
                </div>

                {/* <Link
          href="#contact"
          className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-amber-800 transition-transform hover:scale-105"
        >
          Let&apos;s talk <ArrowUpRight size={16} />
        </Link> */}
            </nav>
        </header>
    );
}
