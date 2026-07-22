import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function Projects() {
    const projects = [
        {
            title: "TaskFlow",
            description: "A productivity app to manage tasks and collaborate with teams.",
            tags: ["Next.js", "Tailwind CSS", "Prisma"],
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
            link: "https://example.com/taskflow",
        },
        {
            title: "ShopSphere",
            description: "An e-commerce platform with modern UI and seamless checkout.",
            tags: ["React", "Stripe", "MongoDB"],
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
            link: "https://example.com/shopsphere",
        },
        {
            title: "PixelPerfect",
            description: "A photography portfolio website for creative professionals.",
            tags: ["HTML", "CSS", "JavaScript"],
            image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
            link: "https://example.com/pixelperfect",
        },
    ];

    return (
        <div className="pt-28 max-w-6xl mx-auto px-6 py-12">
            <div className="mb-12">
                <span className="text-violet-400 text-xs font-semibold uppercase tracking-widest">Projects</span>
                <h1 className="text-3xl sm:text-4xl font-bold text-white mt-1">Some of my recent work</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, idx) => (
                    <div
                        key={idx}
                        className="group bg-[#0e0f14] border border-neutral-800/80 hover:border-neutral-700 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                    >
                        <div className="relative aspect-video overflow-hidden bg-neutral-900">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        <div className="p-6 space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-neutral-400 hover:text-white transition-colors"
                                >
                                    <ExternalLink className="w-5 h-5" />
                                </a>
                            </div>

                            <p className="text-neutral-400 text-sm leading-relaxed">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 pt-2">
                                {project.tags.map((tag, tIdx) => (
                                    <span
                                        key={tIdx}
                                        className="text-xs font-medium px-3 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-300"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}