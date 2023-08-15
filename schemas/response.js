function Response(statusCode, message, data){
   const res = {
      status:parseInt(statusCode),
      response:{
        status:parseInt(statusCode),
        success: statusCode!=200 && statusCode!=201 ? false : true,
        message,
        data: typeof(data) == "object" ? data : new Array(...data),
        createdAt: new Date()
      }
   }
   return res 
}

export default Response