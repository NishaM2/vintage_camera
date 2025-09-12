import { motion } from "framer-motion"
import img1 from "../assets/vintage1.webp"
import img2 from "../assets/vintage2.webp"
import img3 from "../assets/vintage3.webp"

function Pictures () {
    return (
        <div className="pictures h-[100vh] w-[100vw] flex justify-center">
            <motion.img src={img3} 
                initial={{ scale:0.1 }}
                whileInView={{ scale:1 }}
                transition={{ duration: 0.7 }}
                className="h-40 w-40 xl:w-50 xl:h-50 2xl:w-60 2xl:h-60 left-50 -rotate-20 absolute "/>
            <motion.img src={img1} 
                initial={{ scale:0.1 }}
                whileInView={{ scale:1 }}
                transition={{ duration: 0.7 }}                
                className="h-40 w-40 xl:w-50 xl:h-50 2xl:w-60 2xl:h-60 mt-80 left-60 rotate-10 absolute "/>
            <motion.img src={img2} 
                initial={{ scale:0.1 }}
                whileInView={{ scale:1 }}
                transition={{ duration: 0.7 }}                
                className="h-40 w-40 xl:w-50 xl:h-50 2xl:w-60 2xl:h-60 right-60 2xl:right-70 mt-30 -rotate-10 absolute "/>
        </div>
    )
}

export default Pictures