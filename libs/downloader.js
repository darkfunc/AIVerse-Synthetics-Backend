import fetch from 'node-fetch';
import { promises as fsPromises, constants } from 'fs';
import path from 'path';

async function download(url, userId, fileName, __dirname) {

    const targetDirectory = path.join(__dirname, 'downloads', userId.toString());
    let filename = fileName+"-"+Math.floor(Math.random()* 1000000000000000).toString()+"-.png".trim()
    const filePath = path.join(targetDirectory, filename);
    try {
        const isTargetExists = await fsPromises.access(targetDirectory, constants.F_OK)
            .then(() => true)
            .catch(() => false);

        if (!isTargetExists) {
            await fsPromises.mkdir(targetDirectory, { recursive: true });
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Error downloading the image: ${response.statusText}`);
        }

        const fileBuffer = await response.buffer()
        await fsPromises.writeFile(filePath, fileBuffer);
        console.log('Image downloaded and saved successfully.');
        return filename
    } catch (error) {
        console.error('Error:', error.message);
    }
};

export{download}