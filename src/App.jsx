import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import TopCoins from './components/TopCoins'
import ChartSection from './components/ChartSection'
import About from './components/About'
import News from './components/News'
import Contact from './components/Contact'
import Footer from './components/Footer'



const App = () => {
  return (
    <>
   <Navbar/>
   <Hero/>
   <Stats/>
   <TopCoins/>
   <ChartSection/>
   <About/>
   <News/>
   <Contact/>
   <Footer/>
    </>
  )
}

export default App