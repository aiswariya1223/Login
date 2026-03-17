import { useState } from "react";
import {Link, useNavigate } from "react-router-dom";
import axios from "axios"
import { useContext } from "react";
import { Context } from "../context";
const SignUp = () => {
    const {   email, setEmail,
                pass, setPass,
                Fristname, setFristname,
                Lastname, setLastname,
                Username, setUsername,}=useContext(Context)
    const navigate =useNavigate()
    const [emailErr, setEmailErr] = useState(true)
    const [passErr, setPassErr] = useState(true)
    const [FristErr, setFristErr] = useState(true)
    const [LastErr, setLastErr] = useState(true)
    const [UserErr, setUserErr] = useState(true)

    

    const emailregex = /^[A-Za-z0-9]{3,}@gmail\.com$/
    const passregex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*\w)[^\s]{6,}$/
    const Fristregex = /^[A-Za-z]+$/
    const Lastregex = /^[A-Za-z.]+$/
    const Userregex = /^[A-Za-z0-9_-~$]+$/

    const emailHandler = (e) => {
        setEmail(e.target.value)
    }
    const passHandler = (e) => {
        setPass(e.target.value)
    }
    const firstHandler = (e) => {
        setFristname(e.target.value)
    }
    const lastHandler = (e) => {
        setLastname(e.target.value)
    }
    const userHandler = (e) => {
        setUsername(e.target.value)
    }
 const [step, setStep] = useState(1)
    const next = () => {
        let isVaildStep = true;
        if (!emailregex.test(email)) {
            setEmailErr(false)
            isVaildStep = false;
        }
        else {

            setEmailErr(true)

        }
        if (!passregex.test(pass)) {
            setPassErr(false)
            isVaildStep = false;
        } else {
            setPassErr(true)
        }
        if (isVaildStep) {
            setStep(2)
        }
    }
    const submit = () => {
        let isVaild = true;
        if (!Fristregex.test(Fristname)) {
            setFristErr(false)
            isVaild = false;
        }
        else {
            setFristErr(true)


        }
        if (!Lastregex.test(Lastname)) {
            setLastErr(false)
            isVaild = false;
        } else {
            setLastErr(true)
        }
        if (!Userregex.test(Username)) {
            setUserErr(false)
            isVaild = false;
        } else {
            setUserErr(true)
        }
        if (isVaild) {
            let SignUpdetails = axios.post("https://insta-login-gh81.onrender.com/signUp", { "username": Username, "Email": email, "password": pass })
            SignUpdetails.then(function (msg) {
                console.log(msg.data)

            })

            navigate("/")
        }

    }


    return (
        <section className="flex justify-center">
            {
                step == 1 && (
                    <div className="flex flex-col gap-3 px-3 w-full  md:w-[50%]">
                        <div >
                            <img className="w-[16%]" src="https://www.techtalkthai.com/wp-content/uploads/2024/11/meta-logo.png"></img>
                        </div>
                        <div className="hidden md:block">
                            <h1 className="font-bold text-2xl">Get started on instagram</h1>
                            <p>Sign up to see photos and videos from your friends.</p>
                        </div>
                        <div>
                            <h1 className="font-medium text-2xl text-black">What's your Email address ?</h1>
                            <p>Enter the email address on which you can be contracted. No one will see this on your profile</p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div>
                                <input required value={email} onChange={emailHandler} className="border  border-gray-400 w-[100%] p-2 py-3 rounded-md focus:outline-1 outline-black" type="text" placeholder="Email" />
                                <label style={{fontSize: "13px",display: emailErr ? "none" : "block" }} className="text-red-600" >
                                    Enter email Like:(abc123@gmail.com)
                                </label>
                            </div>
                            <div>

                                <input value={pass} onChange={passHandler} className="border border-gray-400 w-full p-2 py-3 rounded-md focus:outline-1 outline-black" type="text" placeholder="Password" />
                                <label style={{ fontSize: "13px", display: passErr ? "none" : "block" }} className="text-red-600 ">
                                    Enter password minimum 6 characters,atlest one capitalLetter,number,Special symbols(&,$)
                                </label>

                            </div>

                        </div>
                        <div className="flex flex-col gap-2">
                            <div>
                                <button onClick={next} className="bg-blue-700 text-white w-full p-1 py-2 rounded-3xl">Next</button>
                            </div>

                            <div>
                                <Link to="/"><button className="border border-blue-700 text-blue-700 w-full p-1 py-2 rounded-3xl">I already have an account</button> </Link>
                            </div>
                        </div>
                    </div>
                )
            }
            {
                step == 2 && (
                    <div className="flex flex-col gap-3 px-3 w-full  md:w-[50%]">
                        <div >
                            <img></img>
                        </div>
                        <div className="hidden md:block">
                            <h1 className="font-bold text-2xl">Get started on instagram</h1>
                            <p>Sign up to see photos and videos from your friends.</p>
                        </div>
                        <div>
                            <h1 className="font-medium text-2xl text-black">What's your fullname?</h1>
                            <p>Enter the email address on which you can be contracted. No one will see this on your profile</p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div>
                                <input value={Fristname} onChange={firstHandler} className="border border-gray-400 w-[100%] p-2 py-3 rounded-md focus:outline-1 outline-black" type="text" placeholder="Frist Name" />
                                <label style={{ fontSize: "13px", display: FristErr ? "none" : "block" }} className="text-red-600">Please enter your frist name</label>
                            </div>
                            <div>
                                <input value={Lastname} onChange={lastHandler} className="border border-gray-400 w-full p-2 py-3 rounded-md focus:outline-1 outline-black" type="text" placeholder="Last Name" />
                                <label style={{ fontSize: "13px", display: LastErr ? "none" : "block" }} className="text-red-600">Please enter your Last name</label>
                            </div>
                            <div>
                                <input value={Username} onChange={userHandler} className="border border-gray-400 w-full p-2 py-3 rounded-md focus:outline-1 outline-black" type="text" placeholder="Username" />
                                <label style={{fontSize: "13px", display: UserErr ? "none" : "block" }} className="text-red-600">Please enter your Username name includes(_,-,$)</label>

                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <div>
                                <button onClick={submit} className="bg-blue-700 text-white w-full p-1 py-2 rounded-3xl">Submit</button>
                            </div>

                            <div>
                                <Link to="/"><button className="border border-blue-700 text-blue-700 w-full p-1 py-2 rounded-3xl">I already have an account</button> </Link>
                            </div>
                        </div>

                    </div>
                )
            }

        </section>
    )
}

export default SignUp