import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import heroimg from '../assets/image1.png';
import image from '../assets/image2.png';

export default function Portfolio() {
    return (
        <main className="max-w-6xl mx-auto px-6 pt-28">
            {/* HERO SECTION */}
            <section className="min-h-[80vh] flex flex-col-reverse lg:flex-row items-center justify-between gap-12 py-12 relative">
                <div className="flex-1 space-y-6 text-center lg:text-left">
                    <span className="text-violet-400 text-lg font-medium">Hello, I'm</span>

                    <h1 className="text-5xl sm:text-7xl font-extrabold text-white tracking-tight">
                        Ajay<span className="text-violet-500">.</span>
                    </h1>

                    <p className="text-violet-400/90 font-semibold uppercase tracking-widest text-sm sm:text-base">
                        Frontend Developer
                    </p>

                    <p className="text-neutral-400 text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed">
                        I build beautiful, responsive, and user-friendly web applications that bring ideas to life.
                    </p>

                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                        <Link
                            to="/projects"
                            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-medium px-6 py-3 rounded-lg transition-all shadow-lg shadow-violet-600/25"
                        >
                            View My Work
                            <ArrowRight className="w-4 h-4" />
                        </Link>

                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 border border-neutral-700 hover:border-neutral-500 text-white font-medium px-6 py-3 rounded-lg transition-all bg-neutral-900/40"
                        >
                            Contact Me
                        </Link>
                    </div>
                </div>

                <div className="flex-1 relative flex justify-center items-center">
                    <div className="absolute bg-violet-600/20 rounded-full blur-[100px] -z-10" />

                    <div className="relative w-full rounded-3xl overflow-hidden border border-neutral-800 bg-neutral-900">
                        <img
                            src={heroimg}
                            alt="Ajay"
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                        />
                    </div>
                </div>
            </section>

            {/* QUICK ABOUT PREVIEW */}
            <section className="py-20 border-t border-neutral-800/60">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5 relative">
                        <div className="rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900">
                            <img
                                src={image}
                                alt="Working"
                                className="w-full h-full object-cover grayscale"
                            />
                        </div>

                        <div className="absolute -bottom-6 -left-6 bg-[#121318]/90 backdrop-blur-md border border-neutral-800 p-4 rounded-xl flex items-center gap-4 shadow-xl">
                            <div className="p-3 bg-violet-500/10 text-violet-400 rounded-lg">
                                <Sparkles className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-white">2+</h4>
                                <p className="text-xs text-neutral-400 font-medium">Years Experience</p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7 space-y-4">
                        <span className="text-violet-400 text-xs font-semibold uppercase tracking-widest">About Me</span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-white">Passionate Full Stack Developer</h2>

                        <p className="text-neutral-400 leading-relaxed pt-2">
                            I specialize in building clean, performant, and scalable applications. Check out my full background and project showcase!
                        </p>

                        <Link
                            to="/about"
                            className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 font-medium pt-2 transition-colors"
                        >
                            Read More About Me <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}