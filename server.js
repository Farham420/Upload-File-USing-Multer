const express = require("express")
const app = express()
const { appendFile } = require("fs")
const multer = require("multer")
const path = require("path")
const PORT = 4500
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
   return cb(null, './uploads')
  },
  filename: function (req, file, cb) {
    return cb(null,`${Date.now()}-${file.originalname}`)
  }
})

const upload = multer({ storage: storage })
app.use(express.json())
app.set("view engine","ejs")
app.set("views",path.resolve("./views"))
app.use(express.urlencoded({extended:false}))


app.post("/upload",upload.single("ProfileImage"),(req,res)=>{
console.log(req.file)
return res.redirect("/")
})

app.get("/",(req,res)=>{
    res.render("home")
})


app.listen(PORT)