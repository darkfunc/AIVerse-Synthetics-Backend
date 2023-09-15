import { Request, Response } from 'express';
import { openai, prisma } from '../config/config';
import { Download } from '../libs/download.lib';
import { promises } from 'fs';
import path from 'path';

// Create and store an image based on a given prompt using the OpenAI API.
const createImage = async (req: Request, res: Response) => {
  try {
    const { prompt }: any = req.body;
    // Check if the prompt is missing.
    if (!prompt) {
      return res.status(400).json({ message: 'Invalid body form' });
    }

    // Generate an image using the OpenAI API.
    const openaiResponse = await openai.images.generate({
      prompt: prompt,
      //@ts-ignore
      user: req.user.name,
      size: '1024x1024',
      n: 1,
      response_format: 'url',
    });

    // Check if image generation fails.
    if (!openaiResponse.data) {
      return res.status(400).json({ message: 'bad request' });
    }

    // Download and store the generated image.
    const isImageDownloaded = await Download(
      //@ts-ignore
      openaiResponse.data[0].url,
      //@ts-ignore
      req.user.id.toString(),
      prompt.split(' ').join('-'),
    );

    // Check if the image is downloaded and stored successfully.
    if (!isImageDownloaded) {
      return res.status(501).json({ message: 'unable to generate your image' });
    }

    const image = await prisma.images.create({
      data: {
        prompt,
        //@ts-ignore
        content: isImageDownloaded,
        //@ts-ignore
        userId: parseInt(req.user.id),
        createdAt: new Date(),
      },
    });

    return res.status(201).json(image);
  } catch (err: any) {
    console.log(`!- ${err.message}`);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Retrieve images associated with the authenticated user.
const getUserImages = async (req: Request, res: Response) => {
  try {
    const userImages = await prisma.images.findMany({
      where: {
        //@ts-ignore
        userId: parseInt(req.user.id),
      },
    });

    return res.status(200).json(userImages);
  } catch (err: any) {
    console.log(`!- ${err.message}`);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Retrieve an image by it's ID
const getImageById = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    // Check if the ID is missing.
    if (!id) {
      return res.status(400).json({ message: 'Invalid body form' });
    }

    const userImage = await prisma.images.findUnique({
      where: {
        id: parseInt(id),
      },
    });

    // Check if it doesn't exist.
    if (!userImage) {
      return res.status(404).json({ message: "image doesn't exist" });
    }

    return res.status(200).json({ ...userImage });
  } catch (err: any) {
    console.log(`!- ${err.message}`);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete an image by its ID, including removing it from the file system.
const deleteImage = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    if (!id) {
      // Check if the ID is missing.
      return res.status(400).json({ message: 'Invalid body form' });
    }

    const userImage = await prisma.images.findUnique({
      where: {
        id: parseInt(id),
      },
    });

    // Check if the image doesn't exist.
    if (!userImage) {
      return res.status(404).json({ message: 'Image not found' });
    }

    // Remove stored images related to the user.
    await promises.rm(
      path.join(
        __dirname.split('controllers').join(''),
        //@ts-ignore
        `public/download/${req.user.id}/${userImage.content}`,
      ),
    );

    // Delete the image from the database.
    await prisma.images.delete({
      where: {
        id: parseInt(id),
      },
    });

    return res.status(200).json({ message: 'image deleted' });
  } catch (err: any) {
    console.log(`!- ${err.message}`);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export { createImage, getUserImages, getImageById, deleteImage };
