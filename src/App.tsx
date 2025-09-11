import "../src/index.css"
import Hero from "./components/Hero"
import Intax from "./components/Intax"
import Nav from "./components/Nav"
import { IconSearch, IconMenu } from '@tabler/icons-react'
import Retroscope from "./components/RetroScope"
import Pictures from "./components/Pictures"
import Collection from "./components/Collections"
function App() {
  
  return (
    <div className="relative flex flex-col items-center">
      <Nav/>
      <IconSearch size={12} stroke={2} className="fixed top-12 left-5 "/>
      <IconMenu size={12} stroke={2} className="fixed top-4 left-5 "/>
      <svg width="64" height="635" viewBox="0 0 64 635" fill="none" xmlns="http://www.w3.org/2000/svg" className="left-5 fixed">
        <path d="M34.5 19V880.5" stroke="black" stroke-width="2"/>
      </svg>
      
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
  )
}

export default App
