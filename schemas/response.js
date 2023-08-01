function Response(statusCode, message, data){
   const res = {
      status:parseInt(statusCode),
      response:{
        status:parseInt(statusCode),
        success: statusCode!==200 || statusCode!==201 ? false : true,
        message,
        data: data.length < 1 ? [] : new Array(...data),
        createdAt: new Date().getTime()
      }
   }
   return res 
}

export default Response