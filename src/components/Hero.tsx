import img from "../assets/Maincam.png"

function Hero () {
    return (
        <div className="h-[100vh] w-[100vw] flex justify-center items-center">
            <div className="h-1/2 flex flex-col justify-center">
                <h1 className="text-brown font-double text-[13rem]/40 text-center">UNLIMITED <br/>RELEASE IPA</h1>
                <img src={img} className="absolute scale-200 rotate-25 ml-50 mt-15"/>
            </div>
        </div>
    )
}

export default Hero