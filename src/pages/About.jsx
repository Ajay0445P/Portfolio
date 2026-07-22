import React from 'react';
import { Sparkles } from 'lucide-react';

export default function About() {
    return (
        <div className="pt-32 pb-20 max-w-6xl mx-auto px-6">
            <span className="text-violet-400 text-xs font-semibold uppercase tracking-widest">About Me</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2 mb-8">My Journey & Background</h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5 relative">
                    <div className="rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900 aspect-[4/3]">
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                            alt="Working"
                            className="w-full h-full object-cover grayscale"
                        />
                    </div>
                    <div className="mt-6 p-6 bg-[#0e0f14] border border-neutral-800 rounded-xl space-y-2">
                        <h3 className="text-white font-semibold">Quick Stats</h3>
                        <p className="text-sm text-neutral-400">⚡ 2+ years of full-stack experience</p>
                        <p className="text-sm text-neutral-400">🚀 15+ completed projects</p>
                        <p className="text-sm text-neutral-400">🌐 Based in San Francisco, CA</p>
                    </div>
                </div>

                <div className="lg:col-span-7 space-y-6 text-neutral-300 leading-relaxed">
                    <p>
                        Hello! I'm Alex Raj, a full-stack web developer passionate about building clean, performant, and scalable applications.
                    </p>
                    <p>
                        I specialize in the modern JavaScript/TypeScript ecosystem—focusing on React, Next.js, Node.js, and Tailwind CSS.
                    </p>
                    <h2 className="text-2xl font-bold text-white pt-4">Work Experience</h2>
                    <div className="space-y-4">
                        <div className="p-4 bg-[#0e0f14] border border-neutral-800/80 rounded-xl">
                            <span className="text-violet-400 text-xs font-mono">2023 - Present</span>
                            <h4 className="text-lg font-bold text-white">Full Stack Developer @ TechCorp</h4>
                            <p className="text-sm text-neutral-400 mt-1">Built responsive web applications, improved API latency by 30%, and integrated Stripe payments.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}