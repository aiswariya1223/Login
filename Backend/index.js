const express = require("express")
const cors = require("cors")
const App = express()
//const PORT = process.env.PORT || 3000;
let UserArr = []
App.use(cors())
App.use(express.json())
App.use(express.urlencoded({ extended: true }))
App.post("/signUp", function (req, res) {
    UserArr.push(req.body)
    console.log(UserArr)
})
App.post("/login", function (req, res) {
    const { LoginEmail, LoginPass } = req.body
    const user = UserArr.find(function (u) {
        return u.Email == LoginEmail && u.password == LoginPass
    })
    if (user) {
        res.send(true)
        console.log("Login Succes")

    }

    else {
        res.send(false)
        console.log("login failed")
    }


})
App.listen(PORT, function () {
    console.log("server Started...")
})