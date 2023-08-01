function validate(obj){
    for(let i in obj){
        if(!obj[i] || obj[i]=="null" || obj[i]=="undefined"){
           return false
        }
    }
    return obj
}
export{validate}