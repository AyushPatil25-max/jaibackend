const express=require('express');
const app=express();
app.set('view engine','ejs');
const userModel=require('./models/user');
const postModel=require('./models/post');
const cookieParser = require('cookie-parser');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken')
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());



app.get('/login',(req,res)=>{
res.render('login')
});
console.log("its running jai");

app.post('/register', async (req,res)=>{
    let{email,password,username,age,name}=req.body

    let user=await userModel.findOne({email});
    if(user) return res.status(500).send("user already register");

bcrypt.genSalt(10,(err,salt)=>{
    bcrypt.hash(password,salt, async (err,hash)=>{
     let user=await userModel.create({
        username,
        email,
        age,
        name,
        password:hash
      });
     let token= jwt.sign({email:email,userid:user._id},"shhh");
     res.cookie('token',token);
     res.send("registered");
    })
})


})

app.listen(3000);
