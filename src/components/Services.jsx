import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
    FiMonitor,
    FiServer,
    FiDatabase,
    FiLayers,
    FiZap,
    FiCommand
} from 'react-icons/fi';
import { TbRocket } from 'react-icons/tb';

const Services = () => {
    const servicesData = [
        { id: 1, icon: <FiMonitor />, color: "#61DAFB", title: "Frontend Development", description: "Building fast, responsive, and modern user interfaces with React.js and Tailwind CSS.", tags: ["React.js", "Tailwind", "Modern UI/UX", "Framer Motion", "Responsive"] },
        { id: 2, icon: <FiServer />, color: "#339933", title: "Backend Development", description: "Designing robust server-side logic and secure RESTful APIs using Node.js and Express.", tags: ["Node.js", "Express", "JWT Auth", "RESTful APIs", "Middleware"] },
        { id: 3, icon: <FiDatabase />, color: "#47A248", title: "Database Design", description: "Managing data efficiently and designing scalable NoSQL & SQL schemas.", tags: ["MongoDB", "MySQL", "Mongoose", "Data Modeling", "Optimization"] },
        { id: 4, icon: <FiLayers />, color: "#F7DF1E", title: "Full Stack Integration", description: "Developing seamless end-to-end web applications by integrating the full MERN stack.", tags: ["MERN", "Full Stack", "Axios", "CORS", "Client-Server"] },
        { id: 5, icon: <FiZap />, color: "#14b8a6", title: "Performance Optimization", description: "Enhancing web speed and performance using modern techniques like lazy loading.", tags: ["SEO", "Core Vitals", "Caching", "Code Splitting", "Performance"] },
        { id: 6, icon: <FiCommand />, color: "#ffffff", title: "API Testing & Tools", description: "Ensuring high-quality software with rigorous API testing using Postman and Git.", tags: ["Postman", "Git/GitHub", "API Testing", "Debugging", "Env Vars"] }
    ];

    return (
        <section className='bg-transparent pt-20 pb-10 px-6'>
            {/* 1. شبكة الكروت */}
            <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {servicesData.map((service, index) => (
                    <ServiceCard key={service.id} service={service} index={index} />
                ))}
            </div>

            {/* 2. الزرار النهائي بنفس ألوان واستايل الكود (Cyan & Black) */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mt-28 flex flex-col items-center justify-center text-center gap-10"
            >
                <div className="space-y-2">
                    <h3 className="text-white text-3xl font-black tracking-tight">Ready to start a project?</h3>
                    <p className="text-gray-400 text-lg font-medium">Let's build something extraordinary together.</p>
                </div>

                <a href="#Contact">
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(20, 184, 166, 0.4)" }}
                        whileTap={{ scale: 0.98 }}
                        className="group cursor-pointer relative flex items-center gap-4 px-12 py-4 rounded-full bg-transparent border-2 border-[#14b8a6] text-white font-bold text-lg transition-all duration-300 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-[#14b8a6] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />

                        <span className="relative z-10 group-hover:text-black transition-colors duration-300">Let's Work Together</span>
                        <TbRocket className="relative z-10 text-2xl group-hover:rotate-12 group-hover:scale-125 group-hover:text-black transition-all duration-300" />
                    </motion.button>
                </a>
            </motion.div>
        </section>
    );
};

const ServiceCard = ({ service, index }) => {
    const divRef = useRef(null);
    const [opacity, setOpacity] = useState(0);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);
    const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        if (!divRef.current) return;
        const rect = divRef.current.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
        setSpotlightPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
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
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="group relative w-full rounded-[2.5rem] border border-white/5 bg-[#0d151a]/40 backdrop-blur-3xl p-9 transition-all duration-500 hover:border-[#14b8a6]/30 hover:shadow-[0_0_40px_-10px_rgba(20,184,166,0.2)]"
        >
            <div
                className="pointer-events-none absolute -inset-px rounded-[2.5rem] transition-opacity duration-500"
                style={{
                    opacity,
                    background: `radial-gradient(400px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(20, 184, 166, 0.12), transparent 70%)`,
                }}
            />

            <div className="relative z-10 flex flex-col gap-6" style={{ transform: "translateZ(60px)" }}>
                <div
                    style={{ color: service.color, background: `${service.color}10` }}
                    className="text-4xl w-16 h-16 flex items-center justify-center rounded-2xl border border-white/10 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500"
                >
                    {service.icon}
                </div>

                <h2 className="text-2xl font-black text-white group-hover:text-[#14b8a6] transition-colors duration-300">
                    {service.title}
                </h2>

                <p className="text-gray-400 text-[15px] leading-relaxed font-medium line-clamp-3 group-hover:text-gray-300">
                    {service.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-2">
                    {service.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="px-4 py-1.5 rounded-full border border-white/5 bg-white/5 text-[11px] font-bold text-gray-500 group-hover:text-[#14b8a6] group-hover:border-[#14b8a6]/20 transition-all">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default Services;