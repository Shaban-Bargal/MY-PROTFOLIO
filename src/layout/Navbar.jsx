import React, { useState, useEffect } from 'react'
import Button from '../components/Button'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// تم توحيد الـ href لتتطابق تماماً مع الـ IDs في الـ Hero وباقي السكاشن
const navLink = [
    { href: 'Home', label: 'Home' },
    { href: 'About', label: 'About' },
    { href: 'Projects', label: 'Projects' },
    { href: 'Services', label: 'My Services' },
]

const menuVariants = {
    hidden: { opacity: 0, y: -20, transition: { staggerChildren: 0.05, staggerDirection: -1 } },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    },
    exit: {
        opacity: 0,
        y: -20,
        transition: { duration: 0.3, ease: 'easeInOut', staggerChildren: 0.05, staggerDirection: -1 }
    }
}

const navbarVariants = {
    hidden: { y: -20, opacity: 0, scale: 0.98, filter: 'blur(10px)' },
    visible: {
        y: 0, opacity: 1, scale: 1, filter: 'blur(0px)',
        transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.12, delayChildren: 0.4 }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: -15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
}

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // دالة السكرول الناعم - تمنع السلوك الافتراضي وتتحرك بانسيابية
    const scrollToSection = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setOpen(false); // غلق القائمة في الموبايل بعد الاختيار
        }
    };

    return (
        <motion.header
            initial="hidden"
            animate="visible"
            variants={navbarVariants}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-2 bg-black/40 backdrop-blur-xl border-b border-white/5' : 'md:py-6 py-4'
                }`}
        >
            <nav className="container mx-auto px-4 md:px-20 lg:px-44 flex items-center justify-between">

                {/* Logo - الضغط عليه يعيدك للأعلى */}
                <motion.a
                    variants={itemVariants}
                    href="#Home"
                    onClick={(e) => scrollToSection(e, 'Home')}
                    className="text-4xl md:text-5xl tracking-tight cursor-pointer transition-all duration-300 select-none pb-2"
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

                {/* Desktop Navigation */}
                <div className='hidden md:flex items-center gap-2'>
                    <motion.div
                        variants={itemVariants}
                        className='relative bg-white/5 backdrop-blur-md rounded-full px-2 py-1.5 flex items-center gap-1 border border-white/10'
                    >
                        {navLink.map((link, index) => (
                            <motion.a
                                key={index}
                                href={`#${link.href}`}
                                onClick={(e) => scrollToSection(e, link.href)}
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className='relative px-5 py-2 text-[13px] font-medium text-white/70 hover:text-white transition-colors rounded-full group cursor-pointer'
                            >
                                <span className='relative z-10'>{link.label}</span>
                                <span className='absolute inset-0 bg-[#20B2A6]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full' />
                            </motion.a>
                        ))}
                    </motion.div>
                </div>

                {/* Right Side - Button & Toggle */}
                <div className="flex items-center gap-3">
                    <motion.div variants={itemVariants}>
                        <a href="#Contact" onClick={(e) => scrollToSection(e, 'Contact')}>
                            <Button
                                className='group relative cursor-pointer overflow-hidden rounded-full border border-[#20B2A6]/50 bg-transparent px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-all duration-300 md:px-8 md:text-sm shadow-[0_0_15px_rgba(32,178,166,0.1)] hover:shadow-[0_0_25px_rgba(32,178,166,0.4)] outline-none ring-0'
                                size='sm'
                            >
                                <span className='relative z-10 flex items-center justify-center gap-2 group-hover:text-black transition-colors duration-300'>
                                    Hire Me
                                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                                </span>
                            </Button>
                        </a>
                    </motion.div>

                    {/* Mobile Menu Trigger */}
                    <motion.div variants={itemVariants} className='md:hidden'>
                        <button
                            onClick={() => setOpen(!open)}
                            className='w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white active:scale-90 transition-transform'
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={open ? 'close' : 'open'}
                                    initial={{ opacity: 0, rotate: -90 }}
                                    animate={{ opacity: 1, rotate: 0 }}
                                    exit={{ opacity: 0, rotate: 90 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {open ? <X size={20} /> : <Menu size={20} />}
                                </motion.div>
                            </AnimatePresence>
                        </button>
                    </motion.div>
                </div>
            </nav>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        variants={menuVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className='md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden'
                    >
                        <div className='flex flex-col px-8 py-10 gap-6'>
                            {navLink.map((link, index) => (
                                <motion.a
                                    variants={itemVariants}
                                    key={index}
                                    href={`#${link.href}`}
                                    onClick={(e) => scrollToSection(e, link.href)}
                                    className='text-2xl font-semibold text-white/60 hover:text-[#20B2A6] transition-colors flex items-center justify-between group cursor-pointer'
                                >
                                    {link.label}
                                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[#20B2A6]">→</span>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    )
}

export default Navbar