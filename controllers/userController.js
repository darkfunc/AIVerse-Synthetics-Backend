import { prisma } from '../prisma/prisma.js';
import { validate } from '../libs/validator.js';
import Response from '../schemas/response.js';
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken"

async function createUser(req, res) {
  const obj = {
    name: req.body.name,
    email: req.body.email,
    password: req.body.password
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
    return res.status(201).json(Response(201, "user created successfully", []))
  }
  catch(err){
    let _err = err.message.split(' - ')
    let resp = Response(_err[0], _err[1], [])
    return res.status(resp.status).json(resp.response)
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

async function getDetails(req, res){
  const email = req.user.email
  try{
     const usersexsists = await prisma.users.findUnique({
      where:{
        email:email
      }
     })     
     if(!usersexsists)throw new Error("404 - something went wrong");
     return res.status(200).json(usersexsists)
  }
  catch(err){
    let _err = err.message.split(' - ')
    let resp = Response(_err[0], _err[1], [])
    return res.status(resp.status).json(resp.response)
  }
}

async function Login(req, res){
  try{
    const usersexsists = await prisma.users.findUnique({where:{
      email:req.body.email
    }})
    if(!usersexsists)throw new Error("404 - user doesn't exsists!");
    const passwordIsValid = await bcrypt.compare(req.body.password, usersexsists.password)
    if(!passwordIsValid)throw new Error("401 - Incorrect password!");
    const tk = jwt.sign({
      userId:usersexsists.id,
      email:usersexsists.email
    }, process.env.JWT_SECRET, {expiresIn:'6h'})
    let resp = Response(200, "user authenticated successfully!", [{
      userId:usersexsists.id, email:usersexsists.email, tk , expiresIn:'6h'
    }])
    return res.status(resp.status).json(resp.response)
  }
  catch(err){
    console.log(err)
    let _err = err.message.split(' - ')
    let resp = Response(_err[0], _err[1], [])
    return res.status(resp.status).json(resp.response)
  }
}
async function Me(req, res){
  return res.status(200).json(req.user)
}

export { createUser, deleteMe, deleteAllUsers, getDetails, Login, Me }