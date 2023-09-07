import { openai } from "../config/openai.js";
import { prisma } from "../config/prisma.js";
import Response from "../schemas/response.js";

async function generateText(req, res){
  try{
    const _ai = await openai.createCompletion({
        model:"text-davinci-003",
        prompt:`write an essay about ${req.body.prompt}`,
        user:req.user.name,
        max_tokens:4000
    })
    const data   = await _ai.data.choices[0].text
    await prisma.texts.create({data:{
     title:req.body.prompt,
     userId:req.user.id, 
     content:data,
     createdAt:new Date()
    }}).catch(err=>{throw new Error(err)})
    return res.status(200).json(Response(200, 'generated text successfully', [{prompt:req.body.prompt, text:_ai.data.choices[0].text}]))
  } 
  catch(err){
    return res.status(501).json(Response(501, err.message, []))
} 
}

async function findText(req, res){
    try{
        const _id = parseInt(req.body.id)
        if(!_id){
            throw new Error("custom - 200 - requested text id is missing")
        }
        const _text = await prisma.texts.findMany({
            where:{
                userId:req.user.id,
                id:_id
            }
        })
        if(!_text){
            throw new Error("custom - 200 - text content doesn't exsists")
        }
        return res.status(200).json(Response(200, 'fetched text successfully', _text))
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

async function getUserTexts(req, res){
    try{
        const texts = await prisma.texts.findMany({where:{
            userId:req.user.id
        }})
        return res.status(200).json(Response(200, 'fetched texts successfully!', texts))
    }
    catch(err){
        return res.status(501).json(Response(501, err.message , []))
    }
}

async function deleteText(req, res){
    try{
        await prisma.texts.delete({where:{
            userId:req.user.id,
            id:req.body.id
        }})
        return res.status(200).json(Response(200, 'text deleted successfully!', []))
    }
    catch(err){
        return res.status(501).json(Response(501, err.message , []))
    }
}
export{generateText, findText, getUserTexts, deleteText}