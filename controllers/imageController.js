import { prisma } from "../config/prisma.js";
import Response from "../schemas/response.js";
import {openai}from "../config/openai.js"
import {download} from "../libs/downloader.js"
import {fileURLToPath} from "node:url"
import path, {dirname} from "node:path"
import fs from 'node:fs/promises'

async function generateImage(req, res){
    const __dirname = dirname(fileURLToPath(import.meta.url).split("controllers").join("").trim())
    try{
        if(!req.body.prompt){
            throw new Error("custom - 501 - invalid body form!")
        }
        const image = await openai.createImage({
            prompt:req.body.prompt,
            n:1,
            response_format:'url',
            user:req.user.name,
            size:'1024x1024',
        }).catch(err=>{throw new Error(err)})
        if(image.status!==200 && image.status!==201){
            throw new Error("custom - 401 - something went wrong")
        }
        const filePath = await download(image.data.data[0].url.trim(), req.user.id.toString(), req.body.prompt.split(" ").join("-"), __dirname)
        const data = await prisma.images.create({
            data:{
                title:req.body.prompt,
                url:filePath,
                userId:req.user.id,
                createdAt:new Date(),
            }
        })
        let url = `http://localhost:${process.env.PORT || 8080}/api/v1/downloads/${req.user.id}/${data.url}`.trim()
        return res.status(201).json(Response(201, 'image generation successfull!', [{...data, url}]))
    }
    catch(err){
        if (err.message.includes("custom")) {
            let _err = err.message.split(' - ')
            let resp = Response(_err[1], _err[2], [])
            return res.status(resp.status).json(resp.response)
          }
          console.log(err)
          return res.status(500).json({data:{message:err.message}})
        }
}
async function getUserImages(req, res){
try{
    const images = await prisma.images.findMany({where:{
        userId:req.user.id
    }})
    const images_modified = images.map((image)=>{
        let url = `http://localhost:${process.env.PORT || 8080}/api/v1/downloads/${req.user.id}/${image.url}`.trim()
        let _image = image
        _image.url = url
        return _image
    })
    return res.status(200).json(Response(200, 'fetched images successfully!', images_modified))
}
catch(err){
        return res.status(401).json(err)
}
}
async function deleteImages(req, res){
try{
    const __dirname = dirname(fileURLToPath(import.meta.url).split("controllers").join("").trim())
    const _id = parseInt(req.body.id)
    const _image = await prisma.images.findUnique({
        where:{
            userId:req.user.id,
            id:_id
        }
    })
    if(!_image){
        throw new Error("custom - 401 - image doesn't exists")
    }
    let filePath = path.join(__dirname, `/downloads/${req.user.id}/${_image.url}`)
    await prisma.images.delete({
        where:{
            userId:req.user.id,
            id:_id
        }
    })
    await fs.rm(filePath)
    throw new Error("custom - 200 - image deleted successfully")
}
  catch (err) {
    if (err.message.includes("custom")) {
      let _err = err.message.split(' - ')
      let resp = Response(_err[1], _err[2], [])
      return res.status(resp.status).json(resp.response)
    }
    return res.status(501).json(Response(501, err.message , []))
  }
}

async function findImage(req, res){
    try{
        const _id = parseInt(req.body.id)
        if(!_id)return res.status(400).json({data:{response:{message:"invalid body form"}}})
        const _image = await prisma.images.findUnique({
            where:{
                id:_id
            }
        })
        let img = _image
        img.url = `http://localhost:${process.env.PORT || 8080}/api/v1/downloads/${req.user.id}/${_image.url}`.trim()
        if(!_image){
            throw new Error("custom - 200 - any image doesn't exsists")
        }
        return res.status(200).json(Response(200, 'fetched image successfully', img))
    }
    catch(err){
        if (err.message.includes("custom")) {
            let _err = err.message.split(' - ')
            let resp = Response(_err[1], _err[2], [])
            return res.status(resp.status).json(resp.response)
          }
          console.log(err)
          return res.status(501).json(Response(501, err.message , []))
        }
}

export{generateImage, getUserImages, deleteImages, findImage}