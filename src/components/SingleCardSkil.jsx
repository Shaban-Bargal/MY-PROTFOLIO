import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
    SiMongodb, SiExpress, SiReact, SiNodedotjs, SiTailwindcss,
    SiRedux, SiJavascript, SiTypescript, SiGit, SiPostman,
    SiCplusplus, SiOpenjdk, SiFlutter, SiMysql, SiFramer, SiDart
} from 'react-icons/si';

const SingleCardSkil = () => {
    const skillsData = [
        {
            category: "Frontend",
            items: [
                { name: "React", icon: <SiReact />, color: "#61DAFB" },
                { name: "Redux", icon: <SiRedux />, color: "#764ABC" },
                { name: "Tailwind", icon: <SiTailwindcss />, color: "#06B6D4" },
                { name: "Framer", icon: <SiFramer />, color: "#E11D48" },
                { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E" },
                { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
            ]
        },
        {
            category: "Backend",
            items: [
                { name: "Node.js", icon: <SiNodedotjs />, color: "#339933" },
                { name: "Express", icon: <SiExpress />, color: "#FFFFFF" },
                { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
                { name: "MySQL", icon: <SiMysql />, color: "#4479A1" },
            ]
        },
        {
            category: "Others",
            items: [
                { name: "Flutter", icon: <SiFlutter />, color: "#02569B" },
                { name: "Dart", icon: <SiDart />, color: "#0175C2" },
                { name: "C++", icon: <SiCplusplus />, color: "#00599C" },
                { name: "Java", icon: <SiOpenjdk />, color: "#ED8B00" },
                { name: "Git", icon: <SiGit />, color: "#F05032" },
                { name: "Postman", icon: <SiPostman />, color: "#FF6C37" },
            ]
        }
    ];

    return (
        <div className="flex flex-col md:flex-row gap-6 w-full items-stretch px-4">
            {skillsData.map((section, index) => (
                <ToolsCard key={index} section={section} index={index} />
            ))}
        </div>
    );
};

const ToolsCard = ({ section, index }) => {
    const divRef = useRef(null);
    const [opacity, setOpacity] = useState(0);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    // استخدام نفس زوايا الدوران (10deg) الموجودة في My Story
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        if (!divRef.current) return;
        const rect = divRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        x.set(mouseX / width - 0.5);
        y.set(mouseY / height - 0.5);

        setSpotlightPos({ x: mouseX, y: mouseY });
    };

    return (
        <motion.div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setOpacity(1)}
            onMouseLeave={() => { setOpacity(0); x.set(0); y.set(0); }}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
            // تم تطبيق كلاسات الخلفية والحدود والـ Shadow الخاصة بـ My Story هنا
            className="group relative flex-1 rounded-[1.5rem] border border-white/[0.05] bg-[#0d151a]/20 backdrop-blur-2xl p-8 transition-all duration-500 hover:border-[#14b8a644] hover:shadow-[0_0_50px_-15px_rgba(20,184,166,0.3)] min-h-[250px] overflow-hidden"
        >
            {/* Spotlight مع نفس إعدادات My Story */}
            <div
                className="pointer-events-none absolute -inset-px rounded-[1.5rem] transition-opacity duration-500"
                style={{
                    opacity,
                    background: `radial-gradient(600px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(20, 184, 166, 0.15), transparent 65%)`,
                }}
            />

            <div className="relative z-10 h-full flex flex-col" style={{ transform: "translateZ(50px)" }}>
                {/* Header Section */}
                <div className="flex items-center gap-4 mb-8">
                    <h2 className="text-[10px] font-black tracking-[0.4em] uppercase text-white/90 group-hover:text-[#14b8a6] transition-colors whitespace-nowrap">
                        {section.category}
                    </h2>
                    <div className="h-[1px] w-full bg-gradient-to-r from-white/[0.15] to-transparent" />
                </div>

                {/* Skills Grid */}
                <div className="flex flex-wrap gap-3">
                    {section.items.map((skill, sIdx) => (
                        <div
                            key={sIdx}
                            className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.08] hover:border-white/[0.1] transition-all duration-300 group/item"
                        >
                            <span style={{ color: skill.color }} className="text-xl filter drop-shadow-[0_0_8px_rgba(0,0,0,0.5)] group-hover/item:scale-110 transition-transform">
                                {skill.icon}
                            </span>
                            <span className="text-[12px] font-bold text-gray-400 group-hover/item:text-white transition-colors">
                                {skill.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* خط الإضاءة العلوي لزيادة التناسق */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/[0.15] to-transparent" />
            <div className="absolute inset-px rounded-[1.5rem] bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />
        </motion.div>
    );
};

export default SingleCardSkil;