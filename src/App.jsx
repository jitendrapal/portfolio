import Layout from "./components/Layout/Layout";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Contact from "./components/sections/Contact";

function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Skills />
      <Contact />
    </Layout>
  );
}

export default App;
