import { motion } from "framer-motion"

function Hero () {
    return (
        <div className="hero h-[100vh] w-[100vw] flex justify-center items-center">
            <div className="h-1/2 flex flex-col justify-center">
                <motion.h1 
                    className="text-brown font-double text-6xl sm:text-8xl md:text-[9rem]/30 lg:text-[11rem]/35 xl:text-[13rem]/40 2xl:text-[16rem]/60 text-center"
                    initial={{ opacity:0, scale:0 }}
                    animate={{ opacity:1, scale:1 }}
                    transition={{ duration:1, delay:0.5 }}
                >
                    UNLIMITED <br/>RELEASE IPA
                </motion.h1>
                
            </div>
        </div>
    )
}

export default Hero