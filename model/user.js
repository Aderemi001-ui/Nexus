const mongoose=require('mongoose')
const bcrypt=require('bcrypt')
const path=require('path')
require('dotenv').config({ path: path.join(__dirname, '..', '.env') })
if (!process.env.MONGODB_URI) {
  throw new Error('MONGODB_URI is not configured')
}
const response= mongoose.connect(process.env.MONGODB_URI)
 response.then(()=>{
     console.log('SERVER RUNNING ON MONGODB ATLAS')
 })
 .catch(error=>{
    console.error('Error connecting to atlas server',error)
 })
 
 const posts=[]
  adminSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
       password:{
        type:String,
        required:true
       },
      userSchema:{
        type:String
       }
    
  })
  
 
 userSchema=new mongoose.Schema({
    id:mongoose.Schema.Types.ObjectId,
    FirstName:String,
    LastName:String,
    email:String,
    password:String,
    username:String,
blog:[{
     userId:mongoose.Schema.Types.ObjectId,
title:String,
content:String,
image:{
  data:Buffer,
  contentType:String
},
createdAt:{type:Date,default:Date.now},

category:String
}]
  }
)

userSchema.statics.login=async function(email,password){
   const foundUser =await this.findOne({ email: email });

   if (!foundUser) {
      throw new Error('Invalid email or password');
   }

   if (!foundUser.password) {
      throw new Error('Invalid email or password');
   }

   let isMatch=false
   try {
      isMatch=await bcrypt.compare(password,foundUser.password)
   } catch (error) {
      throw new Error('Invalid email or password');
   }
   if (!isMatch) {
      throw new Error('Invalid email or password');
   }

   return foundUser;
}


const user= mongoose.model('user',userSchema)
const admin= mongoose.model('admin',adminSchema)


module.exports=user
