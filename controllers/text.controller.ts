import { Request, Response } from "express";
import { openai, prisma } from "../config/config";

const createText = async (req: Request, res: Response) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ message: "Invalid body form" });
    }

    const openaiResponse = await openai.completions.create({
      model: 'text-davinci-003',
      prompt: `Write a creative essay about ${prompt.trim()}`,
      //@ts-ignore
      user: req.user.name,
      max_tokens: 4000,
    });

    const data = await prisma.texts.create({
      data:{
        prompt,
        content:openaiResponse.choices[0].text,
      //@ts-ignore
        userId:parseInt(req.user.id),
        createdAt:new Date()
      }
    });

    return res.status(200).json(data);
  } catch (err: any) {
    console.log(`!- ${err.message}`)
    return res.status(500).json({ message: 'Internal server error' });
  }
};

const getTextById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.body.id);
    if (!id) {
      return res.status(400).json({ message: "Invalid body form" });
    }

    const text = await prisma.texts.findUnique({
      where:{
        id
      }
    })

    if (!text) {
      return res.status(404).json({ message: 'Text doesn\'t exist' });
    }

    return res.status(200).json(text);
  } catch (err: any) {
    console.log(`!- ${err.message}`)
    return res.status(500).json({ message: 'Internal server error' });
  }
};

const getTextByUserId = async (req: Request, res: Response) => {
  try {
    const textList = await prisma.texts.findMany({
      where:{
        //@ts-ignore
        userId:parseInt(req.user.id)
      }
    });
    return res.status(200).json(textList);
  } catch (err: any) {
    console.log(`!- ${err.message}`)
    return res.status(500).json({ message: 'Internal server error' });
  }
};

const deleteText = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    if (!id) {
      return res.status(400).json({ message: "Invalid body form" });
    }

    const text = await prisma.texts.findUnique({
      where:{
        id:parseInt(id)
      }
    })

    if (!text) {
      return res.status(404).json({ message: "Text not found" });
    }
    
    await prisma.texts.delete({
      where:{
        id:parseInt(id)
      }
    })
    return res.status(200).json({ message: "Text deleted successfully" });
  } catch (err: any) {
    console.log(`!- ${err.message}`)
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export { createText, getTextById, getTextByUserId, deleteText };
