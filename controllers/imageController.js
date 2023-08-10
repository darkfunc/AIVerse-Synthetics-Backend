import { prisma } from "../config/prisma.js";
import Response from "../schemas/response.js";
import {openai}from "../config/openai.js"

async function generateImage(req, res){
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
        await prisma.images.create({
            data:{
                title:req.body.prompt,
                url:image.data.data[0].url,
                userId:req.user.id,
                createdAt:new Date(),
            }
        })
        return res.status(201).json(Response(201, 'image generation successfull!', [{prompt:req.body.prompt, url:image.data.data[0].url}]))
    }
    catch(err){
        if (err.message.includes("custom")) {
            let _err = err.message.split(' - ')
            let resp = Response(_err[1], _err[2], [])
            console.log(resp.response)
          }
          console.log(err)
    }
}
export{generateImage}