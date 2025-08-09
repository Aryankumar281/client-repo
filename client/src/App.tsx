import About from "./components/About"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
// import Services from "./components/Services"

function App() {
  

  return (
     <div className="flex flex-col min-h-screen ">
      <Navbar />
      
      <main className="flex-grow">
        <Hero/>
        <About/>
        {/* <Services/> */}
        <Contact/>
      </main>

      <Footer />
    </div>
  )
}

export default App
