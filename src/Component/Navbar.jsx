import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Download } from 'lucide-react';

export default function Navbar() {
    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Projects', path: '/projects' },
        { name: 'Skills', path: '/skills' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#070709]/80 backdrop-blur-md border-b border-neutral-800/50">
            <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold tracking-tight text-white flex items-center gap-1">
                    AJ<span className="text-violet-500 text-3xl leading-none">.</span>
                </Link>

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive
                                    ? "text-violet-400 font-semibold relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1.5 after:h-1.5 after:bg-violet-500 after:rounded-full"
                                    : "text-neutral-400 hover:text-white transition-colors"
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                <a
                    href="/CV.pdf"
                    download
                    className="inline-flex items-center gap-2 border border-neutral-700 bg-neutral-900/50 hover:bg-neutral-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all"
                >
                    Download CV
                    <Download className="w-4 h-4 text-neutral-400" />
                </a>
            </div>
        </header>
    );
}