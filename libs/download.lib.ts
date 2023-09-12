import axios from "axios"
import { promises, constants } from "fs"

const Download = async (url:String, id:string, fileName:string) => {
  try{
    const targetDir = __dirname.split("\\libs").join(`\\public\\download\\${id}`)
    const targetFilePath = `${targetDir}\\${fileName}-${Math.floor(Math.random()*100000000)}-.png`
    
    const isTargetExsists = await promises.access(targetDir, constants.F_OK).then(()=>true).catch(()=>false)
    if(!isTargetExsists){
      await promises.mkdir(targetDir, {recursive:true})
    }
    const res = await axios.get(url.trim(), {responseType:"arraybuffer"})
    const imageData = await res.data

    if(!imageData){
      throw new Error(`Error downloading the image`);
    }
    await promises.writeFile(targetFilePath, Buffer.from(imageData))
    return targetFilePath.split(`${targetDir}\\`).join("")
  }
  catch(err:any){
    console.warn(err.message)
    return false
  }
}

export { Download }