import React from 'react';
import { motion } from 'framer-motion';

const Line = () => {
    const revealAnimation = {
        initial: { scaleX: 0, opacity: 0 },
        animate: { scaleX: 1, opacity: 1 },
        transition: {
            duration: 1.8,
            delay: 0.3,
            ease: [0.16, 1, 0.3, 1],
        },
    };

    return (
        /* أضفنا overflow-hidden هنا عشان أي حواف زيادة أو Blur ميتخطاش حدود الشاشة */
        <div className="relative w-full overflow-hidden pb-10 flex justify-center items-center pt-10">
            
            {/* حاوية داخلية محدودة بـ max-width */}
            <div className="relative w-full max-w-7xl mx-auto h-[1px] flex items-center justify-center">
                
                {/* 1. الخط الأساسي */}
                <motion.div 
                    variants={revealAnimation}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.5 }}
                    className="absolute w-full h-[1px] origin-center" 
                    style={{
                        background: 'linear-gradient(90deg, transparent 0%, rgba(20, 184, 166, 0.35) 50%, transparent 100%)',
                    }}
                />

                {/* 2. التوهج (الـ Blur) */}
                <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 0.6 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 2.2,
                        delay: 0.6,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute w-full h-[3px] blur-[3px] origin-center"
                    style={{
                        background: 'linear-gradient(90deg, transparent 0%, rgba(20, 184, 166, 0.2) 50%, transparent 100%)',
                    }}
                />
            </div>
        </div>
    );
};

export default Line;