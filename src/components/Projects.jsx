import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiShoppingCart, FiActivity, FiCheckSquare, FiArrowUpRight } from 'react-icons/fi';

const Projects = () => {
    const projectsData = [
        {
            id: "01",
            title: "E-Commerce",
            category: "Scalable Full-Stack",
            description: "Full-stack grocery store: product browsing, cart, login, orders and a seller dashboard. React, Express and MongoDB, deployed on Vercel.",
            icon: <FiShoppingCart />,
            tags: ["Node.js", "MongoDB", "React"],
            link: "https://e-commerce-website-nu-fawn.vercel.app/",
            github: "https://github.com/Shaban-Bargal/e-commerce-website",
            accent: "#14b8a6",
            preview: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1632&auto=format&fit=crop" 
        },
        {
            id: "02",
            title: "Coders Gym",
            category: "Performance UI",
            description: "Animated gym landing page built with React, Tailwind and Framer Motion: reusable sections and scroll animations.",
            icon: <FiActivity />,
            tags: ["Framer Motion", "Tailwind", "Redux"],
            link: "https://shaban-bargal.github.io/Coders-Gym/",
            github: "https://github.com/Shaban-Bargal/Coders-Gym",
            accent: "#f43f5e",
            preview: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop"
        },
        {
            id: "03",
            title: "To-Do List",
            category: "Logic Systems",
            description: "A React to-do app: add, edit, delete and mark tasks done, with the state handled in React hooks.",
            icon: <FiCheckSquare />,
            tags: ["React Hooks", "Storage", "UX"],
            link: "https://shaban-bargal.github.io/To-Do-List-App/",
            github: "https://github.com/Shaban-Bargal/To-Do-List-App",
            accent: "#8b5cf6",
            preview: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1472&auto=format&fit=crop"
        }
    ];

    return (
        <section className="relative py-32 px-6 bg-[#080d10] overflow-hidden">
            
            {/* الخلفية: تأثير الـ Noise الفاخر */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
                 style={{ backgroundImage: `url("https://grainy-gradients.vercel.app/noise.svg")` }}></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {projectsData.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className="group relative flex flex-col h-[650px] bg-[#0d151a]/50 rounded-[2.5rem] border border-white/5 hover:border-white/10 transition-all duration-500 overflow-hidden"
                        >
                            {/* الجزء العلوي: معاينة الصورة بتأثير Overlay */}
                            <div className="relative h-64 overflow-hidden">
                                <img 
                                    src={project.preview} 
                                    alt={project.title} 
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0d151a] via-[#0d151a]/40 to-transparent" />
                                
                                {/* Badge العائم */}
                                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-black tracking-widest text-white uppercase">
                                    {project.category}
                                </div>
                            </div>

                            {/* محتوى الكارد */}
                            <div className="flex flex-col flex-grow p-8 -mt-10 relative z-10">
                                {/* رقم المشروع الهادئ */}
                                <span className="text-6xl font-black text-white/5 absolute top-4 right-8 group-hover:text-white/10 transition-colors">
                                    {project.id}
                                </span>

                                {/* الأيقونة والعنوان */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div 
                                        className="w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all duration-500"
                                        style={{ backgroundColor: `${project.accent}20`, color: project.accent, border: `1px solid ${project.accent}40` }}
                                    >
                                        {project.icon}
                                    </div>
                                    <h3 className="text-3xl font-bold text-white tracking-tight">{project.title}</h3>
                                </div>

                                <p className="text-gray-400 text-sm leading-relaxed mb-8 font-medium line-clamp-3">
                                    {project.description}
                                </p>

                                {/* التقنيات */}
                                <div className="flex flex-wrap gap-2 mb-10">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-[10px] font-mono py-1 px-3 rounded-md bg-white/5 border border-white/5 text-gray-500 group-hover:text-gray-300 transition-colors">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>

                                {/* الأزرار المعدلة: احترافية وتفاعلية */}
                                <div className="mt-auto flex items-center gap-4">
                                    <motion.a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover="hover"
                                        initial="initial"
                                        whileTap={{ scale: 0.97 }}
                                        className="flex-[3] h-14 rounded-2xl flex items-center justify-center gap-3 font-bold text-[12px] tracking-[0.15em] uppercase transition-all duration-300 relative overflow-hidden group/btn"
                                        style={{ 
                                            background: `linear-gradient(135deg, ${project.accent} 0%, ${project.accent}dd 100%)`, 
                                            color: '#000',
                                            boxShadow: `0 10px 20px -10px ${project.accent}60`
                                        }}
                                    >
                                        {/* لمعة ضوئية عند المرور */}
                                        <div className="absolute inset-0 bg-white/30 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 skew-x-12" />
                                        
                                        <span className="relative z-10 flex items-center gap-2">
                                            Live Demo 
                                            <motion.div
                                                variants={{
                                                    initial: { x: 0, y: 0 },
                                                    hover: { x: 4, y: -4 }
                                                }}
                                                transition={{ type: 'spring', stiffness: 300 }}
                                            >
                                                <FiArrowUpRight size={20} strokeWidth={2.5} />
                                            </motion.div>
                                        </span>
                                    </motion.a>

                                    <motion.a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ 
                                            backgroundColor: 'rgba(255,255,255,0.08)',
                                            borderColor: project.accent,
                                            color: project.accent,
                                            scale: 1.05
                                        }}
                                        whileTap={{ scale: 0.9 }}
                                        className="w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center text-white/70 transition-all duration-300"
                                    >
                                        <FiGithub size={24} />
                                    </motion.a>
                                </div>
                            </div>

                            {/* الخط الجانبي المضيء */}
                            <div 
                                className="absolute top-0 left-0 w-[2px] h-0 group-hover:h-full transition-all duration-700"
                                style={{ backgroundColor: project.accent, boxShadow: `0 0 15px ${project.accent}` }}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
