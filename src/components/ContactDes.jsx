import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiGithub, FiSend, FiLinkedin } from 'react-icons/fi';
import { IoLogoWhatsapp } from 'react-icons/io5';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';

const ContactDes = () => {
    const form = useRef();
    const myEmail = "shabanpargal20@gmail.com";
    const myWhatsapp = "201278655408";
    const linkedinUrl = "https://linkedin.com/in/shaban-bargal";
    
    // رابط جيميل المباشر لفتح صفحة "إنشاء رسالة جديدة" فوراً
    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${myEmail}`;

    const sendEmail = (e) => {
        e.preventDefault();

        const loadingToast = toast.loading('Sending your message...', {
            style: {
                borderRadius: '15px',
                background: '#0d151a',
                color: '#fff',
                border: '1px solid rgba(255, 255, 255, 0.1)',
            },
        });

        emailjs.sendForm(
            'service_g1nmm6f',
            'template_lfjrcbp',
            form.current,
            'QatNU-_HBlxENBX7J'
        )
            .then((result) => {
                toast.success("Message Sent! I'll get back to you soon, Shaban.", {
                    id: loadingToast,
                    duration: 5000,
                    style: {
                        borderRadius: '15px',
                        background: '#0d151a',
                        color: '#14b8a6',
                        border: '1px solid rgba(20, 184, 166, 0.3)',
                    },
                });
                e.target.reset();
            }, (error) => {
                toast.error("Oops! Something went wrong.", {
                    id: loadingToast,
                    style: {
                        borderRadius: '15px',
                        background: '#0d151a',
                        color: '#ff4b4b',
                    },
                });
            });
    };

    return (
        <section id="contact" className="pb-14 px-6 relative overflow-hidden bg-transparent">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-16">
                    
                    {/* الجانب الأيسر - معلومات التواصل */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        
                        {/* كرت العنوان والتحفيز */}
                        <div className="p-8 rounded-[2rem] bg-[#0d151a]/40 backdrop-blur-3xl border border-white/5 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                                <FiSend size={60} className="text-[#14b8a6]" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Let's Build Together</h3>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                I'm a third-year IT student building full-stack apps with the MERN stack, and I'm open to junior roles and internships.
                            </p>
                            <div className="flex items-center gap-3 text-[#14b8a6]">
                                <FiMapPin />
                                <span className="text-sm font-medium text-gray-300">Alexandria, Egypt</span>
                            </div>
                        </div>

                        {/* كرت السوشيال ميديا (LinkedIn, GitHub, WhatsApp, Gmail) */}
                        <div className="p-8 rounded-[2rem] bg-[#0d151a]/40 backdrop-blur-3xl border border-white/5">
                            <h3 className="text-lg font-bold text-white mb-6">Connect with me</h3>
                            <div className="flex gap-4">
                                <a href={linkedinUrl} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#14b8a6] hover:border-[#14b8a6]/50 transition-all">
                                    <FiLinkedin size={20} />
                                </a>
                                
                                <a href="https://github.com/shaban-bargal" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#14b8a6] hover:border-[#14b8a6]/50 transition-all">
                                    <FiGithub size={20} />
                                </a>
                                
                                <a href={`https://wa.me/${myWhatsapp}`} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#14b8a6] hover:border-[#14b8a6]/50 transition-all">
                                    <IoLogoWhatsapp size={22} />
                                </a>
                                
                                <a href={gmailComposeUrl} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#14b8a6] hover:border-[#14b8a6]/50 transition-all">
                                    <FiMail size={20} />
                                </a>
                            </div>
                        </div>

                        {/* كرت الإيميل المباشر (بيفتح جيميل فوراً) */}
                        <motion.a
                            href={gmailComposeUrl}
                            target="_blank"
                            rel="noreferrer"
                            whileHover={{ y: -5 }}
                            className="p-6 rounded-[1.5rem] bg-[#14b8a6]/5 border border-[#14b8a6]/20 flex items-center gap-4 group transition-all w-full"
                        >
                            <div className="w-12 h-12 rounded-xl bg-[#14b8a6] flex items-center justify-center text-black shadow-[0_0_15px_rgba(20,184,166,0.3)]">
                                <FiMail size={20} />
                            </div>
                            <div className="flex flex-col">
                                <p className="text-[10px] uppercase tracking-[0.2em] text-[#14b8a6] font-bold opacity-80">Email me directly</p>
                                <p className="text-[13px] text-white font-semibold">{myEmail}</p>
                            </div>
                        </motion.a>
                    </div>

                    {/* الجانب الأيمن - فورم التواصل (EmailJS) */}
                    <div className="lg:col-span-8 p-10 rounded-[2.5rem] bg-[#0d151a]/40 backdrop-blur-3xl border border-white/5 relative">
                        <h3 className="text-2xl font-bold text-white mb-8">Send a Message</h3>
                        <form ref={form} onSubmit={sendEmail} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input name="name" type="text" required placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#14b8a6]/50 transition-all placeholder:text-gray-600" />
                                <input name="email" type="email" required placeholder="Your Email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#14b8a6]/50 transition-all placeholder:text-gray-600" />
                            </div>
                            <input name="subject" type="text" required placeholder="Subject" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#14b8a6]/50 transition-all placeholder:text-gray-600" />
                            <textarea name="message" rows="4" required placeholder="Message" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#14b8a6]/50 transition-all resize-none placeholder:text-gray-600"></textarea>

                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                                className="cursor-pointer w-full py-5 bg-[#14b8a6] text-black font-black rounded-2xl flex items-center justify-center gap-3 transition-all shadow-[0_10px_20px_rgba(20,184,166,0.2)]"
                            >
                                <FiSend /> SEND MESSAGE
                            </motion.button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactDes;
