import "../src/index.css"
import Hero from "./components/Hero"
import Intax from "./components/Intax"
import Nav from "./components/Nav"
import { IconSearch, IconMenu } from '@tabler/icons-react'
import Retroscope from "./components/RetroScope"
import Pictures from "./components/Pictures"
import Collection from "./components/Collections"
import { motion } from "framer-motion"
import CameraScroll from "./components/Camerascroll"
function App() {
  
  return (
    <div className="relative flex flex-col items-center overflow-hidden">
      <div className="flex items-center justify-center h-screen w-screen bg-black text-white text-center p-6 lg:hidden">
        <p className="text-xl font-semibold">
          This site is best viewed on desktop.<br />
          Please open on a larger screen.
        </p>
      </div>
      <div className="hidden lg:flex flex-col items-center w-full">
        <Nav/>
        <motion.div
          initial={{ opacity:0, left:-50 }}
          animate={{ opacity:1, left:0 }}
          transition={{ duration:1, delay:0.5 }}
        >
          <IconSearch size={12} stroke={2} className="fixed top-15 left-5"/>
          <IconMenu size={12} stroke={2} className="fixed top-4 left-5 z-20"/>
          <svg width="64" height="695" viewBox="0 0 64 695" fill="none" xmlns="http://www.w3.org/2000/svg" className="left-5 z-30 fixed">
            <path d="M34.5 19V880.5" stroke="black" strokeWidth="2"/>
          </svg>
        </motion.div>
        
        <CameraScroll/>

        <div className="h-[100vh] w-[100vw] bg-peach">
          <Hero/>
        </div>

        <div className="h-[100vh] w-[100vw] bg-peach">
          <Intax/>
        </div>

        <div className="h-[100vh] w-[100vw] bg-peach">
          <Retroscope/>
        </div>

        <div className="h-[100vh] w-[100vw] bg-peach">
          <Pictures/>
        </div>

        <div className="h-[100vh] w-[100vw] bg-peach">
          <Collection/>
        </div>
      </div>
    </div>
  )
}

export default App
