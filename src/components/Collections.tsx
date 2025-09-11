import img from "../assets/Whitecam.png"
import img1 from "../assets/Black cam.png"

function Collection () {
    return (
        <div className="h-[100vh] w-[100vw] flex flex-col items-center text-center gap-10">
            <div>
                <h1 className="font-cursive text-2xl">other models</h1>
                <h1 className="font-double text-7xl">COLLECTION</h1>
            </div>
            <div className="flex justify-between w-full">
                <div className="flex flex-col font-cursive font-semibold">
                    <img src={img1} className="h-80 ml-30"/>
                    <h1 className="-mt-20 ml-10">INSTAX mini eve</h1>
                    <h1 className="ml-10">$500.00</h1>
                </div>
                <div className="flex flex-col font-cursive font-semibold">
                    <img src={img} className="h-80"/>
                    <h1 className="-mt-20 mr-10">INSTAX mini eve</h1>
                    <h1 className="mr-10">$500.00</h1>
                </div>
            </div>
        </div>
    )
}
export default Collection