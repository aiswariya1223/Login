import { createContext } from "react";
import { useState } from "react";


export const Context = createContext()
const ContextProvider = (data) => {


    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")
    const [Fristname, setFristname] = useState("")
    const [Lastname, setLastname] = useState("")
    const [Username, setUsername] = useState("")
   






    return (
        <Context.Provider value={
            {
                email, setEmail,
                pass, setPass,
                Fristname, setFristname,
                Lastname, setLastname,
                Username, setUsername,
               

            }
        }>
            {data.children}
        </Context.Provider>
    )
}

export default ContextProvider