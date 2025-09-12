import { motion } from "framer-motion"

function Intax () {
    return (
        <motion.div className="intax h-[100vh] w-[100vw] flex justify-between -mt-23" 
            initial={{ opacity:0, y:50 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:1, delay:0.5 }}
        >
           <div className="ml-23 flex flex-col w-1/4 gap-2 2xl:gap-3">
                <h1 className="font-cursive text-xl 2xl:text-2xl font-semibold">
                limited version
                </h1>
                <h1 className="font-double text-8xl/18 2xl:text-9xl/25">
                    INTAX<br/>FUJIFILM
                </h1>
                <h1 className="text-xs/5 2xl:text-sm/5 font-serif">
                    Vintage cameras are more than just tools for photography they are pieces of history. From classic film SLRs to box cameras, each model tells a story of design, innovation, and artistry. Unlike today’s digital devices, vintage cameras encourage patience, creativity, and a hands-on connection with photography. Vintage cameras combine timeless design with mechanical precision. Collectors admire their craftsmanship.
                </h1>
                <div className="bg-black text-white font-double py-1 2xl:py-2 2xl:text-xl w-20 flex justify-center items-center">
                    <h1>BUY NOW</h1>
                </div>
           </div>
           <div className="mr-10 lg:mr-20 h-3/5 w-1/5 grid grid-1 grid-rows-3 gap-4 mt-10">
                <div className="border-3">
                    <div className="flex flex-col p-3">
                        <h1 className="font-double text-xl">RES</h1>
                        <h1 className="-mt-2 text-[0.6rem] font-serif mb-1">camera moments</h1>
                        <svg width="230" height="2" viewBox="0 0 391 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.5 1H391" stroke="black" stroke-width="1.5"/>
                        </svg>
                        <div className="flex justify-between mt-1 2xl:mt-3">
                            <h1 className="font-double text-5xl 2xl:text-6xl">55%</h1>
                            <h2 className="text-[0.5rem] 2xl:text-[0.6rem] font-serif">The evolution of vintage cameras dates <br/> back to the late 19th and early 20th <br/> centuries. Over the decades</h2>
                        </div>
                    </div>
                </div>
                <div className="border-3">
                    <div className="flex flex-col p-3">
                        <h1 className="font-double text-xl">RES</h1>
                        <h1 className="-mt-2 text-[0.6rem] font-serif mb-1">camera moments</h1>
                        <svg width="230" height="2" viewBox="0 0 391 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.5 1H391" stroke="black" stroke-width="1.5"/>
                        </svg>
                        <div className="flex justify-between mt-1 2xl:mt-3">
                            <h1 className="font-double text-5xl 2xl:text-6xl">76%</h1>
                            <h2 className="text-[0.5rem] 2xl:text-[0.6rem] font-serif">The evolution of vintage cameras dates <br/> back to the late 19th and early 20th <br/> centuries. Over the decades</h2>
                        </div>
                    </div>
                </div>
                <div className="border-3">
                    <div className="flex flex-col p-3">
                        <h1 className="font-double text-xl">RES</h1>
                        <h1 className="-mt-2 text-[0.6rem] font-serif mb-1">camera moments</h1>
                        <svg width="230" height="2" viewBox="0 0 391 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.5 1H391" stroke="black" stroke-width="1.5"/>
                        </svg>
                        <div className="flex justify-between mt-1 2xl:mt-3">
                            <h1 className="font-double text-5xl 2xl:text-6xl">23%</h1>
                            <h2 className="text-[0.5rem] 2xl:text-[0.6rem] font-serif">The evolution of vintage cameras dates <br/> back to the late 19th and early 20th <br/> centuries. Over the decades</h2>
                        </div>
                    </div>
                </div>
           </div>
        </motion.div>
    )
}

export default Intax