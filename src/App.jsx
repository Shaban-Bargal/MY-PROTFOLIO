import Navbar from "./layout/Navbar"
import About from "./sections/About"
import Contact from "./sections/Contact"
import Experience from "./sections/Experience"
import FeaturedProjects from "./sections/FeaturedProjects"
import Footer from "./sections/Footer"
import Hero from "./sections/Hero"
import MyService from "./sections/MyService"
import Projects from "./sections/Projects"
import { Toaster } from 'react-hot-toast'; // [1] استيراد المكون هنا


const App = () => {
  
  return (
    <div className='min-h-screen overflow-x-hidden'>
      <Toaster 
        position="top-center" 
        reverseOrder={false} 
        gutter={8}
      />
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <MyService />
        <FeaturedProjects />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

export default App