import axios from 'axios';
import { promises, constants } from 'fs';

// This function downloads an image from a provided URL and saves it to a local directory.

const Download = async (url: string, id: string, fileName: string) => {
  try {
    // Construct the target directory path.
    const targetDir = __dirname
      .split('\\libs')
      .join(`\\public\\download\\${id}`);

    // Generate a unique file name.
    const targetFilePath = `${targetDir}\\${fileName}-${Math.floor(
      Math.random() * 100000000,
    )}-.png`;

    // Check if the target directory exists. If not, create it recursively.
    const isTargetExists = await promises
      .access(targetDir, constants.F_OK)
      .then(() => true)
      .catch(() => false);
    if (!isTargetExists) await promises.mkdir(targetDir, { recursive: true });

    // Make an HTTP GET request to the provided URL with response type as array buffer.
    const res = await axios.get(url.trim(), { responseType: 'arraybuffer' });
    const imageData = await res.data;

    // Check if image data was successfully obtained.
    if (!imageData) {
      throw new Error(`Error downloading the image`);
    }

    // Write the image data to a file in the target directory.
    await promises.writeFile(targetFilePath, Buffer.from(imageData));

    // Return the relative path of the saved image file within the download directory.
    return targetFilePath.split(`${targetDir}\\`).join('');
  } catch (err: any) {
    // Handle errors and log them as warnings.
    console.warn(err.message);

    // Return false to indicate a failure in the download process.
    return false;
  }
};

export { Download };
