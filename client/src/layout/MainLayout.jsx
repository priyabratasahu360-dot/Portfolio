import Hero from "../pages/HeroPage";
import Navbar from "../components/Navbar";
import Projects from "../pages/ProjectsPage";
import Skills from "../pages/SkillPage";
import About from "../pages/AboutPage";
import Footer from "../components/Footer";
export const MainLayout = () => {
  return(
    <div className="min-h-screen">
      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <Projects></Projects>
      <Skills></Skills>
      <Footer></Footer>
    </div>
  )
};
