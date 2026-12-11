import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react'

const Hero = () => {
    // دالة الانتقال للسكشن المطلوب بنعومة
    const scrollToSection = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id='Home' className='relative min-h-screen flex items-center overflow-hidden'>
            {/* Background Image */}
            <div className='absolute inset-0'>
                <img src="/hero-bg.jpg" alt="hero image" className='w-full h-full object-cover opacity-40' />
            </div>

            <div className='absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background'></div>

            {/* Green Dots Animation */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                className='absolute inset-0 overflow-hidden pointer-events-none'
            >
                {[...Array(40)].map((_, index) => (
                    <motion.div
                        key={index}
                        className='absolute w-1.5 h-1.5 rounded-full opacity-60'
                        style={{
                            background: '#20B2A6',
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            boxShadow: '0 0 8px #20B2A6'
                        }}
                        animate={{
                            y: [0, Math.random() * 40 - 20, 0],
                            x: [0, Math.random() * 40 - 20, 0],
                            opacity: [0.2, 0.8, 0.2],
                            scale: [0.5, 1, 0.5],
                        }}
                        transition={{
                            duration: Math.random() * 5 + 3,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    />
                ))}
            </motion.div>

            {/* Main Content */}
            <div className='container mx-auto px-6 pt-32 pb-20 relative z-10'>
                <div className='flex flex-col md:flex-row items-center justify-center gap-16 md:gap-24'>

                    {/* Right Content - Profile Image (على الشمال ومكبرة قليلاً) */}
                    {/* Right Content - Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2 }}
                        className="relative flex flex-col justify-center items-center gap-6 order-1 md:order-1"
                    >
                        <div className="relative group">

                            {/* 1. تأثير التوهج الخلفي - جعلته يتفاعل مع الهوفر بدون أبيض */}
                            <div className="absolute inset-[-10%] bg-[#20B2A6]/20 rounded-full blur-[80px] opacity-50 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none animate-pulse" />

                            {/* 2. الإطار الخارجي - تم تقليل اللون الأبيض فيه ليكون أكثر دقة */}
                            <div className="relative p-[2px] rounded-[3.4rem] bg-gradient-to-br from-[#20B2A6]/30 via-[#20B2A6]/10 to-transparent shadow-2xl">

                                {/* 3. حاوية الصورة */}
                                <div className="relative w-[80vw] sm:w-80 md:w-[23vw] aspect-[4/5] rounded-[3.2rem] overflow-hidden z-10 bg-[#0d0d0d] border border-white/5">

                                    {/* الصورة الأصلية - حافظت على ألوانها وحركتها */}
                                    <img
                                        src="/profile.png"
                                        alt="Shaban"
                                        className="w-full h-full object-cover object-top transition-all duration-1000 scale-[1.08]"
                                    />

                                    {/* 4. إطار داخلي ناعم جداً */}
                                    <div className="absolute inset-0 border-[1px] border-[#20B2A6]/20 rounded-[3.2rem] pointer-events-none z-20"></div>

                                    {/* تم حذف نقطة رقم 5 (اللمعان الأبيض) بناءً على طلبك */}

                                    {/* تدرج ظلي سفلي احترافي لإبراز الصورة */}
                                    <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-20 pointer-events-none" />
                                </div>
                            </div>

                            {/* 6. الزوايا الزخرفية - تعمل كإطار تقني أنيق */}
                            <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-[#20B2A6] rounded-tr-xl z-30 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"></div>
                            <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-[#20B2A6] rounded-bl-xl z-30 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:-translate-x-1 group-hover:translate-y-1"></div>
                        </div>
                    </motion.div>

                    {/* Left Content (على اليمين) */}
                    <div className='flex flex-col items-center md:items-start text-center md:text-left space-y-10 order-2 md:order-2'>
                        <div className='space-y-6'>
                            <motion.h1
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                className='text-6xl md:text-8xl font-black text-white tracking-tighter'
                            >
                                I am <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#20B2A6] via-cyan-400 to-emerald-400'>Shaban</span>
                            </motion.h1>

                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                                className="flex items-center justify-center md:justify-start gap-4"
                            >
                                <div className="hidden md:block h-[2px] w-12 bg-[#20B2A6]"></div>
                                <h2 className='text-2xl md:text-3xl font-light text-gray-300 tracking-wide'>
                                    Full Stack <span className='text-white font-bold'>Developer</span>
                                </h2>
                            </motion.div>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.7 }}
                                className='text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed border-none md:border-l-2 border-[#20B2A6]/20 md:pl-6'
                            >
                                Transforming complex ideas into seamless <span className='text-white'>Full-Stack</span> solutions using <span className='text-[#20B2A6]'>MongoDB, Express, React, and Node.js</span>.
                            </motion.p>
                        </div>

                        {/* Buttons Area */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 }}
                            className='flex flex-wrap justify-center md:justify-start gap-5'
                        >
                            <button
                                onClick={(e) => scrollToSection(e, 'Projects')}
                                className='cursor-pointer group relative flex items-center gap-2 px-10 py-4 rounded-full bg-[#20B2A6] text-black font-bold overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(32,178,166,0.3)]'
                            >
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] transition-transform" />
                                <span className="relative z-10">View My Work</span>
                                <ArrowRight className='w-5 h-5 relative z-10 transition-transform duration-300 group-hover:translate-x-1.5' />
                            </button>

                            <a
                                href="/My-CV.pdf"
                                download="shaban_bargal_CV.pdf"
                                className='cursor-pointer group flex items-center gap-2 px-10 py-4 rounded-full border border-gray-700 text-white font-medium transition-all hover:border-[#20B2A6]/50 active:scale-95'>
                                <Download className='w-5 h-5 group-hover:text-[#20B2A6]' />
                                <span>Download CV</span>
                            </a>
                        </motion.div>

                        {/* Social Media Links */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.3 }}
                            className="flex items-center gap-6 pt-2 pb-20 md:pb-8"
                        >
                            <span className="text-gray-500 text-sm font-medium tracking-widest uppercase text-[10px]">Find me on</span>
                            <div className="flex items-center gap-4">
                                <a href="https://github.com/Shaban-Bargal" target="_blank" rel="noreferrer" className="p-2.5 rounded-full border border-gray-800 text-gray-400 hover:text-[#20B2A6] hover:border-[#20B2A6]/30 transition-all"><Github className="w-5 h-5" /></a>
                                <a href="https://www.linkedin.com/in/shaban-bargal-10021b310/" target="_blank" rel="noreferrer" className="p-2.5 rounded-full border border-gray-800 text-gray-400 hover:text-[#20B2A6] hover:border-[#20B2A6]/30 transition-all"><Linkedin className="w-5 h-5" /></a>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 2 }}
                className='absolute bottom-8 left-1/2 -translate-x-1/2 z-30'
            >
                <a
                    href="#About"
                    onClick={(e) => scrollToSection(e, 'About')}
                    className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                    <span className="text-gray-400 text-[10px] tracking-[0.3em] uppercase font-medium group-hover:text-[#20B2A6] transition-colors duration-300">
                        Scroll
                    </span>

                    <div className="w-[22px] h-[38px] rounded-full border-2 border-gray-500/50 flex justify-center p-1.5 group-hover:border-[#20B2A6] transition-colors duration-500">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="w-1 h-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                        />
                    </div>
                </a>
            </motion.div>
        </section>
    )
}

export default Hero
