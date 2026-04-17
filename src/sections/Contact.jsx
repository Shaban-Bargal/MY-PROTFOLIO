import ContactDes from '../components/ContactDes'
import Title from '../components/Title'

const Contact = () => {
    return (
        // أضفنا id للـ Scroll و overflow-hidden لمنع السكرول بار الزيادة
        <section id="Contact" className="py-10 px-6 relative overflow-hidden bg-transparent">
            <div className="max-w-7xl mx-auto">
                <Title 
                    label="Get In Touch" 
                    title="Let's" 
                    subtitle="Connect" 
                    description={"Have a project in mind? Let's discuss how we can work together to bring your ideas to life."} 
                />
                
                <ContactDes />
            </div>
        </section>
    )
}

export default Contact