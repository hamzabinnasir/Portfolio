import "./App.css"
import "./phone.css"
import { useEffect, useState } from "react"
import Lenis from 'lenis'
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Importing Components
import Home from "./Pages/Home/Home.jsx"
import Featured from "./Pages/Featured/Featured.jsx"
import Resume from "./Pages/Resume/Resume.jsx"
import About from "./Pages/About/About.jsx"
import Testimonial from "./Pages/Testimonial/Testimonial.jsx"
import Services from "./Pages/Services/Services.jsx"
import Skills from "./Pages/Skills/Skills.jsx"
import Contact from "./Pages/Contact/Contact.jsx"
import Footer from "./Pages/Footer/Footer.jsx"
import CustomCursor from "./components/CustomCursor/CustomCursor.jsx"
import CanvasSequence from "./components/CanvasSequence/CanvasSequence.jsx"
import ThreeDSlider from "./components/ThreeDSlider/ThreeDSlider.jsx"
import Loader from "./components/Loader/Loader.jsx"


import ScrollBlobs from "./components/ScrollBlobs/ScrollBlobs.jsx"

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    })

    // Integrate Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
    }
  }, [])

  // Force refresh when window loads to handle late-loading assets
  useEffect(() => {
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", handleLoad);

    // ResizeObserver to handle dynamic content changes (lazy loading images, etc.)
    let resizeTimeout;
    const resizeObserver = new ResizeObserver(() => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 100); // Debounce by 100ms
    });

    // Observe the document body for height changes
    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener("load", handleLoad);
      resizeObserver.disconnect();
      clearTimeout(resizeTimeout);
    };
  }, []);

  const handleLoaderComplete = () => {
    setIsLoading(false);
    // Refresh ScrollTrigger after loader finishes and DOM is revealed
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  };

  return (
    <>
      <CustomCursor />
      {isLoading ? (
        <Loader onComplete={handleLoaderComplete} />
      ) : (
        <div className="app">
          <Home />
          <div className="wrapper">
            <Featured />
            <CanvasSequence />
            <Resume />
            <Services />
            <Skills />
            <ThreeDSlider />
            <ScrollBlobs />
            <Testimonial />
            <About />
            <Contact />
            <Footer />
          </div>
        </div>
      )}
    </>
  )
}