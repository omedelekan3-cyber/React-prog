
import "./App.css";
import Navbare from "./component/Navbare/Navbare.jsx";
import Hero from "./component/Hero/Hero.jsx";
import Films from "./Films.jsx";
import About from "./About.jsx";
import WhyUs from "./WhyUs.jsx";
import Testimonials from "./Testimonials.jsx";
import Footer from "./Footer.jsx";

function App() {
  return (
    <div className="site-shell" id="home">
      <Navbare />
      <main>
        <Hero />
        <Films />
        <About />
        <WhyUs />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
