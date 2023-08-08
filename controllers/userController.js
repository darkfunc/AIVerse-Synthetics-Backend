import { prisma } from '../index.js';
import { validate } from '../libs/validator.js';
import Response from '../schemas/response.js';
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken"

async function createUser() {
  const obj = {
    name: 'sithika',
    email: 'clerov@io',
    password: 'apple123'
  }
  try{
    if (!validate(obj)) throw new Error('400 - required data is missing!');
    const usersexsists = await prisma.users.findUnique({
      where: {
        email: obj.email
      }
    })
    if (usersexsists) throw new Error('409 - user already exsists!');
    let hashed = await bcrypt.hash(obj.password, 10)
    await prisma.users.create({
      data: {
        name: obj.name,
        email: obj.email,
        password: hashed
      }
    })
    console.log('user created')
  }
  catch(err){
    let _err = err.message.split(' - ')
    console.log(Response(_err[0], _err[1], []))
  }
}

async function deleteMe(){
  try{
    const email = 'sithika@me'
    const usersexsists = await prisma.users.findUnique({
      where:{
        email:email
      }
    })
    if(!usersexsists) throw new Error("404 - user doesn't exsists!");
    await prisma.users.delete({
      where:{
        email:email
      }
    })
    return console.log('user deleted!')
  }
  catch(err){
    let _err = err.message.split(' - ')
    console.log(Response(_err[0], _err[1], []))
  }
}

async function deleteAllUsers(){
  try{
    const usersexsists = await prisma.users.findMany()
    if(!usersexsists) throw new Error("404 - any of users doesn't exsists!");
    await prisma.users.deleteMany()
    console.log('all users deleted!')
  }
  catch(err){
    let _err = err.message.split(' - ')
    console.log(Response(_err[0], _err[1], []))
  }
}

async function getDetails(){
  const email = "clerov@io"
  try{
     const usersexsists = await prisma.users.findUnique({
      where:{
        email:email
      }
     })     
     if(!usersexsists)throw new Error("404 - something went wrong");
     console.log(usersexsists)
  }
  catch(err){
    let _err = err.message.split(' - ')
    console.log(Response(_err[0], _err[1], []))
  }
}

async function Login(){
  try{
    const usersexsists = await prisma.users.findUnique({where:{
      email:"clerov@io"
    }})
    if(!usersexsists)throw new Error("404 - user doesn't exsists!");
    const passwordIsValid = await bcrypt.compare('apple123', usersexsists.password)
    if(!passwordIsValid)throw new Error("401 - Incorrect password!");
    const tk = jwt.sign({
      userId:usersexsists.id,
      email:usersexsists.email
    }, process.env.JWT_SECRET, {expiresIn:'6h'})
    console.log(Response(200, "user authenticated successfully!", [{
      userId:usersexsists.id, email:usersexsists.email, tk , expiresIn:'6h'
    }]))
  }
  catch(err){
    console.log(err)
    let _err = err.message.split(' - ')
    console.log(Response(_err[0], _err[1], []))
  }
}
async function Me(req, res){
  return res.status(200).json(req.user)
}

export { createUser, deleteMe, deleteAllUsers, getDetails, Login, Me }