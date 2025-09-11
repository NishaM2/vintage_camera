import img1 from "../assets/vintage1.jpg"
import img2 from "../assets/vintage2.jpg"
import img3 from "../assets/vintage3.jpg"

function Pictures () {
    return (
        <div className="h-[100vh] w-[100vw] flex justify-center -mt-15">
            <img src={img3} className="w-50 h-50 left-50 -rotate-20 absolute  z-10"/>
            <img src={img1} className="w-50 h-50 mt-80 left-60 rotate-10 absolute z-20"/>
            <img src={img2} className="w-50 h-50 right-60 mt-30 -rotate-10 absolute z-30"/>
        </div>
    )
}

export default Pictures