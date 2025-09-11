import img from  "../assets/car.png"

function Retroscope () {
    return (
        <div className="h-[100vh] w-[100vw] flex flex-col -mt-70 gap-10">
            <div className="h-1/2">
                <h1 className="font-double text-[18rem] text-center text-brown tracking-wide">RETROSCOPE</h1>
            </div>
            <div className="flex justify-between">
                <div className="max-h-80 max-w-115 flex flex-col justify-center items-center">
                    <img src={img} className="scale-60"/>
                    <h1 className="absolute mt-80 font-cursive text-xl">Watch the actual footage recorded<br/> on INTAX</h1>
                </div>
                <div className="h-1/2 w-1/4 mr-15 flex flex-col gap-5">
                    <h1 className="text-xs/5 font-semibold">
                        Vintage cameras are more than just tools for photography they are pieces of history. From classic film SLRs to box cameras, each model tells a story of design, innovation, and artistry. Unlike today's digital devices, vintage cameras encourage patience, creativity, and a hands-on connection with photography.
                    </h1>
                    <h1 className="font-semibold font-double text-xl">
                        DESIGN
                    </h1>
                    <h1 className="text-xs/5 font-serif">
                        The evolution of vintage cameras dates back to the late 19th and early 20th centuries, when cameras like Kodak’s Brownie made photography accessible to everyone. Over the decades, iconic brands such as Leica, Polaroid, and Nikon shaped how people captured their memories. Today, these cameras are treasured for both their heritage and functionality.
                    </h1>
                </div>
            </div>
        </div>
    )
}

export default Retroscope