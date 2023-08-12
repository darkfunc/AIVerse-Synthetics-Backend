import { prisma } from "../config/prisma.js";
import Response from "../schemas/response.js";
import {openai}from "../config/openai.js"
import {download} from "../libs/downloader.js"
import {fileURLToPath} from "node:url"
import {dirname} from "node:path"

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
        })
        if(image.status!==200 && image.status!==201){
            throw new Error("custom - 401 - something went wrong")
        }
        const filePath = await download(image.data.data[0].url.trim(), req.user.id.toString(), req.body.prompt.split(" ").join("-"), __dirname)
        await prisma.images.create({
            data:{
                title:req.body.prompt,
                url:filePath,
                userId:req.user.id,
                createdAt:new Date(),
            }
        })
        return res.status(201).json(Response(201, 'image generation successfull!', [{prompt:req.body.prompt, url:filePath}]))
    }
    catch(err){
        if (err.message.includes("custom")) {
            let _err = err.message.split(' - ')
            let resp = Response(_err[1], _err[2], [])
            return res.status(resp.status).json(resp.response)
          }
          console.log(err)}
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
    console.log(images_modified)
    return res.status(200).json(Response(200, 'fetched images successfully!', images_modified))
}
catch(err){
        return res.status(401).json(err)
}
}
export{generateImage, getUserImages}