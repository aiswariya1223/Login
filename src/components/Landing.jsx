import Dashimg from "../assets/dashimg.jpg"
import { useContext } from "react"
import { Context } from "../context"

const Landing = () => {
    const { Username } = useContext(Context)
    return (
        <section className="instaBg">
            <div className="flex justify-center ">

                <div className="w-full  md:w-[50%]">
                    <h1 className="text-center text-gray-600 font-bold text-3xl bg-white">{Username}</h1>
                    <img className="w-full" src={Dashimg}></img>
                </div>
            </div>

        </section>


    )
}
export default Landing