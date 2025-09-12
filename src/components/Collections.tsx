import img from "../assets/Whitecam.png"
import img1 from "../assets/Blackcam.webp"

function Collection () {
    return (
        <div className="collections h-[100vh] w-[100vw] flex flex-col items-center text-center gap-10 py-20">
            <div>
                <h1 className="font-cursive text-2xl 2xl:text-3xl">other models</h1>
                <h1 className="font-double text-7xl 2xl:text-8xl">COLLECTION</h1>
            </div>
            <div className="flex justify-between w-full">
                <div className="flex flex-col font-cursive font-semibold">
                    <img src={img1} className="h-70 xl:h-80 2xl:h-90 ml-20 xl:ml-30"/>
                    <h1 className="-mt-20 ml-10">INSTAX mini eve</h1>
                    <h1 className="ml-10">$500.00</h1>
                </div>
                <div className="flex flex-col font-cursive font-semibold">
                    <img src={img} className="h-70 xl:h-80 2xl:h-90 ml-10 xl:ml-0"/>
                    <h1 className="-mt-20 mr-10">INSTAX mini eve</h1>
                    <h1 className="mr-10">$500.00</h1>
                </div>
            </div>
        </div>
    )
}
export default Collection