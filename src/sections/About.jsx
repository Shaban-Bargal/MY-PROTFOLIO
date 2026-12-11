import React from 'react'
import Title from '../components/Title'
import AboutCard from '../components/MyStory'
import { BsBagCheck } from "react-icons/bs";
import { FaCode } from "react-icons/fa6";
import { LuCodepen } from "react-icons/lu";
import Skils from '../components/Skils';
import SingleCardSkil from '../components/SingleCardSkil';
import Line from '../components/Line';

const About = () => {
    return (
        <div id='About' className='bg-[#080d10] py-12 px-6 '>
            <Title label="Get To Know Me" title="About" subtitle="Me" />

            {/* الحاوية الرئيسية موحدة بـ 4 أعمدة */}
            <div className='max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 mt-14 lg:grid-cols-4 gap-8 pb-12'>
                
                {/* الصف الأول: الكروت الـ 4 الصغيرة */}
                <div className='sm:col-span-2 lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
                    <AboutCard icon={<LuCodepen />} value={"+10"} title="Technologies" />
                    <AboutCard icon={<FaCode />} value={"+4"} title="Projects" />
                    <AboutCard icon={<BsBagCheck />} value={"+3"} title="Certificates" />
                </div>

                {/* الصف الثاني: كارد القصة يمتد لعمودين (نفس عرض كاردين فوقه) */}
                <div className='lg:col-span-2 w-full'>
                    <Skils />
                </div>

                {/* هنا الجزء الفاضي اللي جنب القصة (ممكن تحط فيه كروت المهارات لاحقاً) */}
                <div className='lg:col-span-2 w-full'>
                    <SingleCardSkil/>
                </div>
            </div>
                <Line />
        </div>
    )
}

export default About
