const express = require("express")
const app= express();
const PORT=3000;
const Path = require("path");
const cookieparser = require("cookie-parser")
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require('./models/user');
const { hash } = require("crypto");
const { log } = require("console");
app.set("view engine","ejs")
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(express.static(Path.join(__dirname,'public')));
app.use(cookieparser());



app.get('/',(req,res)=>{
    res.render('index')

});
app.post('/create', (req,res)=>{
    let {username , email , password ,age} = req.body;
    bcrypt.genSalt(10, (err, salt)=> {
    bcrypt.hash(password, salt, async(err, hash)=> {
        console.log(hash)
          let createUser= await User.create({
        username,
        email,
        password:hash,
        age
    })
    const token = jwt.sign({email},"abhinv");
    res.cookie('token',token)
    res.send(createUser);
    });
  
});
  

});
app.get("/login",(req,res)=>{
    res.render('login')
})
app.post('/login', async (req,res)=>{
    const user=await User.findOne({email:req.body.email})
    if(!user) return res.send("error").status(404).json({msg: " User not found"})
        console.log(password)
})
app.get("/logout",(req,res)=>{
   res.cookie('token',"");
   res.redirect('/')
   
})
app.listen(PORT,()=>{
    console.log(`App running on PORT ${PORT}`)
})