import Login from "./components/Login"
import SignUp from "./components/SignUp"
import Landing from "./components/Landing"
import ContextProvider from "./context"
import "./App.css"
import { BrowserRouter, Route, Routes } from "react-router-dom"
const App = () => {
  return (
    <>

      <ContextProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />}></Route>
            <Route path="/signUp" element={<SignUp />}></Route>
            <Route path="/landing" element={<Landing />}></Route>
          </Routes>
        </BrowserRouter>
      </ContextProvider>

    </>
  )
}
export default App
