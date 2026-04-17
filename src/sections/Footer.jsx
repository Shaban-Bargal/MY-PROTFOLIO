import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { IoLogoWhatsapp } from 'react-icons/io5';
import { motion } from 'framer-motion';

// 1. تعريف الـ Variants لنفس حركة الناف بار (Fade in from top)
const navbarVariants = {
    hidden: { y: -20, opacity: 0, scale: 0.98, filter: 'blur(10px)' },
    visible: {
        y: 0, opacity: 1, scale: 1, filter: 'blur(0px)',
        transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
        
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: -15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
}

const Footer = () => {
    const myEmail = "shabanpargal20@gmail.com";
    const myWhatsapp = "201278655408";

    return (
        // 2. تفعيل الأنيميشن على الـ Footer بالكامل
        <motion.footer
            initial="hidden"
            whileInView="visible" // يشتغل الأنيميشن أول ما المستخدم يوصل للفوتر
            viewport={{ once: true, amount: 0.1 }} // يبدأ الأنيميشن لما 10% من الفوتر يظهر
            variants={navbarVariants}
            className="py-12 px-6 border-t border-white/5 bg-transparent relative overflow-hidden"
        >
            <div className="max-w-7xl mx-auto flex flex-col items-center">

                <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8 mb-12">

                    {/* اللوجو بنفس استايل وحركة الناف بار تماماً */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col items-center md:items-start"
                    >
                        <motion.a
                            whileHover={{
                                scale: 1.05,
                                filter: "drop-shadow(0 0 15px rgba(32, 178, 166, 0.5))"
                            }}
                            href="#"
                            className="text-4xl md:text-5xl tracking-tight transition-all duration-300 select-none pb-2"
                            style={{
                                fontFamily: "'Dancing Script', cursive",
                                background: "linear-gradient(to bottom right, #FFFFFF 30%, #20B2A6 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                fontWeight: "700",
                            }}
                        >
                            Shaban
                        </motion.a>
                        <p className="text-gray-500 text-sm mt-1 font-medium tracking-wide">Full Stack Developer</p>
                    </motion.div>

                    {/* أيقونات السوشيال ميديا مع أنيميشن */}
                    <motion.div variants={itemVariants} className="flex gap-4">
                        <a href="https://github.com/shaban-bargal" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#20B2A6] hover:border-[#20B2A6]/50 transition-all shadow-[0_0_10px_rgba(32,178,166,0.05)]">
                            <FiGithub size={18} />
                        </a>
                        <a href={`https://wa.me/${myWhatsapp}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#20B2A6] hover:border-[#20B2A6]/50 transition-all shadow-[0_0_10px_rgba(32,178,166,0.05)]">
                            <IoLogoWhatsapp size={18} />
                        </a>
                    </motion.div> 

                    {/* زرار العودة للأعلى مع أنيميشن */}
                    <motion.button
                        variants={itemVariants}
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="cursor-pointer px-6 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 text-sm hover:text-white hover:border-[#20B2A6]/30 transition-all flex items-center gap-2 group"
                    >
                        Back to top
                        <span className="group-hover:-translate-y-1 transition-transform text-[#20B2A6]">↑</span>
                    </motion.button>
                </div>

                {/* الجزء السفلي مع أنيميشن */}
                <motion.div
                    variants={itemVariants}
                    className="w-full pt-8 border-t border-white/5 flex flex-col md:flex-row justify-center items-center gap-4"
                >
                    <p className="text-gray-500 text-[13px] font-medium">
                        © {new Date().getFullYear()} <span className="text-white">Shaban Bargal</span>. Made with <span className="text-[#20B2A6]">&nbsp;❤&nbsp;</span> in Egypt
                    </p>

                </motion.div>

            </div>
        </motion.footer>
    );
};

export default Footer;