import React from 'react';
import { motion } from 'framer-motion';

const Title = ({ label, title, subtitle, description , padding = 16 }) => {
    return (
        <div className={`flex flex-col items-center justify-center bg-[#080d10] text-white font-sans py-${padding} `}>

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                // px-4 py-1.5 بدلاً من px-6 py-2، و mb-4 بدلاً من mb-6
                className="px-4 py-1.5 mb-4 border border-[#14b8a633] rounded-full bg-[#0d151a] shadow-[0_0_15px_rgba(20,184,166,0.1)]"
            >
                <span className="flex items-center text-xs font-medium text-[#14b8a6] tracking-widest py-1 px-1">
                    {label}
                </span>
            </motion.div>


            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="text-5xl md:text-6xl font-bold tracking-tight text-center"
            >
                {title} <span className="bg-gradient-to-r from-[#14b8a6] to-[#2dd4bf] bg-clip-text text-transparent">
                    {subtitle}
                </span>
            </motion.h1>
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="max-w-2xl text-center md:w-[550px] px-3 text-gray-400 leading-relaxed text-lg mt-4"
            >
                {description}
            </motion.p>

        </div>
    );
};

export default Title;