import { prisma } from '../config/prisma.js';
import { validate } from '../libs/validator.js';
import Response from '../schemas/response.js';
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken"
import fs from "fs/promises"
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

async function createUser(req, res) {
  const obj = {
    name: req.body.name,
    email: req.body.email,
    password: req.body.password
  }
  try {
    if (!validate(obj)) throw new Error('custom - 400 - required data is missing!');
    const usersexsists = await prisma.users.findUnique({
      where: {
        email: obj.email
      }
    })
    if (usersexsists) throw new Error('custom - 409 - user already exsists!');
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
  catch (err) {
    if (err.message.includes("custom")) {
      let _err = err.message.split(' - ')
      let resp = Response(_err[1], _err[2], [])
      return res.status(resp.status).json(resp.response)
    }
    console.log(err)
  }
}

async function deleteMe(req, res) {
  try {
    const email = req.user.email
    const usersexsists = await prisma.users.findUnique({
      where: {
        email: email,
        id:req.user.id
      }
    })
    if (!usersexsists) throw new Error("custom - 404 - user doesn't exsists!");
    await prisma.images.deleteMany({
      where:{
        userId:req.user.id
      }
    })
    await prisma.images.deleteMany({where:{userId:req.user.id}})
    await prisma.texts.deleteMany({where:{userId:req.user.id}})
    const __dirname = dirname(fileURLToPath(import.meta.url).split("controllers").join("").trim())
    let filePath = path.join(__dirname, `/downloads/${req.user.id}/`)
    await fs.rm(filePath, {recursive:true, force:true})


    await prisma.users.delete({
      where: {
        email: email,
        id:req.user.id
      }
    })
    return res.status(200).json(Response(200, "account deleted successfully :(", []).response)
  }
  catch (err) {
    if (err.message.includes("custom")) {
      let _err = err.message.split(' - ')
      let resp = Response(_err[1], _err[2], [])
      return res.status(resp.status).json(resp.response)
    }
    console.log(err)
  }
}

async function getDetails(req, res) {
  const email = req.user.email
  try {
    const usersexsists = await prisma.users.findUnique({
      where: {
        email: email
      }
    })
    if (!usersexsists) throw new Error("custom - 404 - something went wrong");
    return res.status(200).json(usersexsists)
  }
  catch (err) {
    if (err.message.includes("custom")) {
      let _err = err.message.split(' - ')
      let resp = Response(_err[1], _err[2], [])
      return res.status(resp.status).json(resp.response)
    }
    console.log(err)
  }
}

async function Login(req, res) {
  try {
    const usersexsists = await prisma.users.findUnique({
      where: {
        email: req.body.email
      }
    })
    if (!usersexsists) throw new Error("custom - 404 - user doesn't exsists!");
    const passwordIsValid = await bcrypt.compare(req.body.password, usersexsists.password)
    if (!passwordIsValid) throw new Error("custom - 401 - Incorrect password!");
    const tk = jwt.sign({
      userId: usersexsists.id,
      email: usersexsists.email
    }, process.env.JWT_SECRET, { expiresIn: '6h' })
    let resp = Response(200, "user authenticated successfully!", [{
      userId: usersexsists.id, email: usersexsists.email, tk, expiresIn: '6h'
    }])
    return res.status(resp.status).json(resp.response)
  }
  catch (err) {
    if (err.message.includes("custom")) {
      let _err = err.message.split(' - ')
      let resp = Response(_err[1], _err[2], [])
      return res.status(resp.status).json(resp.response)
    }
    console.log(err)
  }
}
async function Me(req, res) {
  return res.status(200).json(req.user)
}

async function editUser(req, res){
  try{
    
    await prisma.users.update({
      where:{
        email:req.user.email,
        id:req.user.userId
      },
      data:{
        name:req.body.name,
      }
    })
    return res.status(200).json(Response(200, "user details changed successfully", []))
  }
  catch(err){
    if (err.message.includes("custom")) {
      let _err = err.message.split(' - ')
      let resp = Response(_err[1], _err[2], [])
      return res.status(resp.status).json(resp.response)
    }
    console.log(err)
  }
}

export { createUser, deleteMe, getDetails, Login, Me, editUser }