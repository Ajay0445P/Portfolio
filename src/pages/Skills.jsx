import React from 'react';

export default function Skills() {
    const skills = [
        { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
        { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", invert: true },
        { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
        { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
        { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    ];

    return (
        <div className="pt-32 pb-20 max-w-6xl mx-auto px-6">
            <span className="text-violet-400 text-xs font-semibold uppercase tracking-widest">Tech Stack</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2 mb-10">Skills & Tools</h1>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {skills.map((s, i) => (
                    <div key={i} className="flex flex-col items-center p-6 bg-[#0e0f14] border border-neutral-800 rounded-xl hover:border-neutral-700 transition-all">
                        <img src={s.icon} alt={s.name} className={`w-12 h-12 mb-3 ${s.invert ? 'invert' : ''}`} />
                        <span className="text-sm font-medium text-neutral-300">{s.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}