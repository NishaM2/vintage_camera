import img from  "../assets/car.webp"
import { motion } from "framer-motion"

function Retroscope () {
    return (
        <div className="retroscope h-[100vh] w-[100vw] flex flex-col -mt-60  ">
            <div className="h-1/2">
                <h1 className="font-double text-[14rem] xl:text-[17rem] 2xl:text-[21rem] text-center text-brown tracking-wide">RETROSCOPE</h1>
            </div>
            <div className="flex justify-between">
                <motion.div className="max-h-80 max-w-115 flex flex-col justify-center items-center xl:ml-10"
                    initial = {{ y:100 }}
                    whileInView={{ y:0}}
                    transition={{ duration:1, delay:0.3 }}
                >
                    <img src={img} className="scale-60"/>
                    <h1 className="absolute mt-80 font-cursive text-xl">Watch the actual footage recorded<br/> on INTAX</h1>
                </motion.div>
                <motion.div className="h-1/2 w-1/4 mr-15 flex flex-col gap-5 2xl:mt-10"
                    initial = {{ y:100 }}
                    whileInView={{ y:0}}
                    transition={{ duration:1, delay:0.3 }}
                >
                    <h1 className="text-xs/5 2xl:text-sm font-semibold">
                        Vintage cameras are more than just tools for photography they are pieces of history. From classic film SLRs to box cameras, each model tells a story of design, innovation, and artistry. Unlike today's digital devices, vintage cameras encourage patience, creativity, and a hands-on connection with photography.
                    </h1>
                    <h1 className="font-semibold font-double text-xl 2xl:text-2xl">
                        DESIGN
                    </h1>
                    <h1 className="text-xs/5 2xl:text-sm font-serif">
                        The evolution of vintage cameras dates back to the late 19th and early 20th centuries, when cameras like Kodak’s Brownie made photography accessible to everyone. Over the decades, iconic brands such as Leica, Polaroid, and Nikon shaped how people captured their memories. Today, these cameras are treasured for both their heritage and functionality.
                    </h1>
                </motion.div>
            </div>
        </div>
    )
}

export default Retroscope