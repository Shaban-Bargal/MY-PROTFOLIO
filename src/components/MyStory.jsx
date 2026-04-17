import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const UltraGlassCard = ({ icon, value, title }) => {
    const divRef = useRef(null);
    const [opacity, setOpacity] = useState(0);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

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

    const handleMouseLeave = () => {
        setOpacity(0);
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setOpacity(1)}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group relative w-full max-w-[320px] rounded-[1.5rem] border border-white/[0.05] bg-[#0d151a]/20 backdrop-blur-2xl p-7 transition-all duration-500 hover:border-[#14b8a644] hover:shadow-[0_0_50px_-15px_rgba(20,184,166,0.3)]"
        >
            <div
                className="pointer-events-none absolute -inset-px rounded-[1.5rem] transition-opacity duration-500"
                style={{
                    opacity,
                    background: `radial-gradient(400px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(20, 184, 166, 0.15), transparent 65%)`,
                }}
            />

            <div
                className="relative z-10 flex items-center gap-5"
                style={{ transform: "translateZ(50px)" }}
            >
                {/* تم تكبير الـ size إلى 16 
                */}
                <div className="relative flex size-16 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-transparent text-[#14b8a6] text-2xl shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:shadow-[#14b8a622]">
                    {icon}
                    <div className="absolute inset-0 rounded-xl bg-[#14b8a6] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-20" />
                </div>

                <div className="flex flex-col space-y-0.5">
                    <h3 className="text-3xl font-black tracking-tighter">
                        <span className="bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent group-hover:from-[#14b8a6] group-hover:to-[#2dd4bf] transition-all duration-700">
                            {value}
                        </span>
                    </h3>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-500/80 transition-colors duration-500 group-hover:text-[#14b8a6]/80 leading-tight">
                        {title}
                    </p>
                </div>
            </div>

            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/[0.15] to-transparent" />
            <div className="absolute inset-px rounded-[1.5rem] bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />
        </motion.div>
    );
};

export default UltraGlassCard;