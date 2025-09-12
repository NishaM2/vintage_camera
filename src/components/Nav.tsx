import { useState, useEffect } from "react"
import { motion } from "framer-motion"

function Nav () {
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY
            setIsScrolled(scrollTop>70)
        } 
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <motion.div 
            initial={{ opacity:0, y:-50 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:1, delay:0.5 }}
            className={`w-full m-3 px-5 md:px-7 lg:px-10 flex justify-between top-0 fixed z-10 ${
                isScrolled
                    ? `mt-0  bg-peach`
                    : ''
            }`}>
            <div className="text-brown font-double text-xl ml-5 lg:text-3xl lg:ml-10 xl:text-4xl ">FUJIFILM</div>
            <div className="flex justify-center items-center bg-brown">
                <h1 className="text-peach font-double px-1 text-xl lg:px-3 xl:text-2xl">BUY NOW</h1>
            </div>
        </motion.div>
    )
}

export default Nav