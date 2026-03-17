import sideImage from "../assets/side image.png"
import { Link, useNavigate } from "react-router-dom";

import axios from "axios"
import { useState } from "react";

const Login = () => {
    const navigate = useNavigate()
    const [loginUser, setLoginUser] = useState("")
    const [loginPass, setLoginPass] = useState("")
    const [loginUserErr, setLoginUserErr] = useState(true)
    const [loginPassErr, setLoginPassErr] = useState(true)
    const [loginErr, setLoginErr] = useState(true)
    const LoginUserIhandler = (e) => {
        setLoginUser(e.target.value)
    }

    const LoginUserRegex = /^[A-Za-z0-9]{3,}@gmail\.com$/
    const LoginPassRegex = /^[A-Za-z0-9]/
    const LoginPassIhandler = (e) => {
        setLoginPass(e.target.value)
    }
    const logIN = (e) => {
        e.preventDefault()
        let isVaildLogin = true;
        if (!LoginUserRegex.test(loginUser)) {
            setLoginUserErr(false)
            isVaildLogin = false;
        } else {
            setLoginUserErr(true)
        }
        if (!LoginPassRegex.test(loginPass)) {
            setLoginPassErr(false)
            isVaildLogin = false;
        } else {
            setLoginPassErr(true)
        }
        if (isVaildLogin) {
            
            let Logindetails = axios.post("https://insta-login-gh81.onrender.com/login", { "LoginEmail": loginUser, "LoginPass": loginPass })
            Logindetails.then(function (msg) {
                if (msg.data == true) {
                    navigate("/landing")
                }
                if (msg.data == false) {
                    setLoginErr(false)
                }
            })
        }



    }

    return (
        <section className="md:flex md:justify-around" >
            <div className="hidden md:block" style={{ width: "60%", height: "100vh" }} >
                <img style={{ width: "100%", height: "100vh" }} src={sideImage} />
            </div>
            <div className="flex flex-col items-center gap-20  md:w-[35%]" >
                <p className="font-light text-gray-400 md:hidden">English (UK)</p>
                <div className="flex justify-center">
                    <img className="w-[35%] md:hidden" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8lv-iEOWtRxGDqsOR-Pa1kIiqN298569zVA&s"></img>
                </div>
                <div className="hidden md:block">
                    <p className="font-bold text-2xl">Instagram Log in</p>
                </div>
                <div className="w-full px-2">
                    <form className="w-full">
                        <label className="text-red-600 font-medium " style={{ display: loginErr ? "none" : "block" }}>Create a new account!</label>
                        <div className="flex flex-col items-center gap-3 w-full " >

                            <div className="w-full">
                                <input value={loginUser} onChange={LoginUserIhandler} className="border border-gray-400 w-full p-2 py-3 rounded-md focus:outline-1 outline-black" type="text" placeholder="Username or email address" />
                                <label style={{ display: loginUserErr ? "none" : "block" }} className="text-red-600">Please enter your email</label>
                            </div>
                            <div className="w-full">
                                <input value={loginPass} onChange={LoginPassIhandler} className="border  border-gray-400 w-full p-2 py-3 rounded-md focus:outline-1 outline-black" type="text" placeholder="Password" />
                                <label style={{ display: loginPassErr ? "none" : "block" }} className="text-red-600">Please enter your password</label>
                            </div>
                            <div className="w-full">
                                <button onClick={logIN} className="bg-blue-700 text-white w-full p-1 py-2 rounded-3xl">Log in</button>
                            </div>
                            <div>
                                <p>Forgotten password?</p>
                            </div>


                        </div>
                    </form>
                </div>
                <div className="text-center w-full px-2 flex flex-col gap-2">
                    <Link to="/signUp"><button className="border border-blue-700 text-blue-700 w-full p-1 py-2 rounded-3xl">Create new account</button> </Link>
                    <p style={{ fontSize: "17px" }} className="font-medium text-gray-500">∞ Meta</p>
                </div>
            </div>

        </section>
    )
}
export default Login