# AIVerse Synthetics API
--------
## Tech

AIVerse Synthetics API uses a number of open source projects to work properly:

- [Express](https://expressjs.com) - Nodejs web framework
- [Prisma](https://prisma.io) - awesome web-based text editor
- [Typescript](https://typescriptlang.com) - Free open source high level programming language

## Installation

AIVerse Synthetics requires [Node.js](https://nodejs.org/) v16+ to run.

make sure there is a .env file in your project folder and it contains following
```env
PORT="HERE"
JWT_SECRET="HERE"
OPENAI_API_KEY="HERE"
DATABASE_URL="HERE"
HOST="http://localhost: or ..."
```
Install the dependencies and devDependencies and start the server.

```sh
cd "project folder path"
npm i
npx prisma generate
npx prisma migrate --dev
npm start  #for development process use npm run dev
```

## Routes

Here are the all information about routes you need to know about

-------

#### Create user account:
```md
http://localhost:8000/auth/signup
```
Example request
```js
   try{
     const endpointUrl = "http://localhost:8000/auth/signup" 
     const requestBody = {
        name:"test user",
        email:"user@test.io",
        password:"test@123"
     }  
     const response = await fetch(endpointUrl, {method:"POST",headers:{'Content-Type':'application/json'}, body:JSON.stringfy(requestBody)});
     const data = await res.json()
     console.log(data.message)
    }
   catch(err){
       console.log(err.message)
   }
   
```
#### Login:
```md
http://localhost:8000/auth/login
```
Example request
```js
   try{
     const endpointUrl = "http://localhost:8000/auth/login" 
     const requestBody = {
        email:"user@test.io",
        password:"test@123"
     }  
     const response = await fetch(endpointUrl, {method:"POST",headers:{'Content-Type':'application/json'}, body:JSON.stringfy(requestBody)});
     const data = await res.json()
     console.log(data.message)
    }
   catch(err){
       console.log(err.message)
   }
   
```
#### Delete user account:
```md
http://localhost:8000/auth/delete
```
Example request
```js
   try{
     const endpointUrl = "http://localhost:8000/auth/delete" 
     const response = await fetch(endpointUrl, {method:"DELETE", headers:{'Authorization':'token here'}});
     const data = await res.json()
     console.log(data.message)
    }
   catch(err){
       console.log(err.message)
   }
   
```
#### Update user name:
```md
http://localhost:8000/auth/update
```
Example request
```js
   try{
     const endpointUrl = "http://localhost:8000/auth/update" 
     const requestBody = {
         name:"test user 1"
     }
     const response = await fetch(endpointUrl, {method:"PATCH", headers:{'Authorization':'token here'}, body:JSON.stringfy(requestBody)});
     const data = await res.json()
     console.log(data.message)
    }
   catch(err){
       console.log(err.message)
   }
   
```
#### Get user information:
```md
http://localhost:8000/auth/me
```
Example request
```js
   try{
     const endpointUrl = "http://localhost:8000/auth/me" 
     const response = await fetch(endpointUrl, {method:"GET", headers:{'Authorization':'token here'}});
     const data = await res.json()
     console.log(data.message)
    }
   catch(err){
       console.log(err.message)
   }
   
```

--------------
#### Create an image:
```md
http://localhost:8000/user/images/create
```
Example request
```js
   try{
     const endpointUrl = "http://localhost:8000/user/images/create" 
     const requestBody = {
         prompt:"your prompt here"
     }
     const response = await fetch(endpointUrl, {method:"POST", headers:{'Authorization':'token here'}, body:JSON.stringfy(requestBody)});
     const data = await res.json()
     console.log(data)
    }
   catch(err){
       console.log(err.message)
   }
   
```
#### Get all the images related to the user:
```md
http://localhost:8000/user/images/all
```
Example request
```js
   try{
     const endpointUrl = "http://localhost:8000/user/images/all" 
     const response = await fetch(endpointUrl, {method:"GET", headers:{'Authorization':'token here'}});
     const data = await res.json()
     console.log(data)
    }
   catch(err){
       console.log(err.message)
   }
   
```
#### Get image by image id:
```md
http://localhost:8000/user/images/find
```
Example request
```js
   try{
     const endpointUrl = "http://localhost:8000/user/images/find" 
     const requestBody = {
         id:"id"
     }
     const response = await fetch(endpointUrl, {method:"POST", headers:{'Authorization':'token here'}, body:JSON.stringfy(requestBody)});
     const data = await res.json()
     console.log(data)
    }
   catch(err){
       console.log(err.message)
   }
   
```
#### Delete Image:
```md
http://localhost:8000/user/images/delete
```
Example request
```js
   try{
     const endpointUrl = "http://localhost:8000/user/images/delete" 
     const requestBody = {
         id:"id"
     }
     const response = await fetch(endpointUrl, {method:"DELETE", headers:{'Authorization':'token here'}, body:JSON.stringfy(requestBody)});
     const data = await res.json()
     console.log(data.message)
    }
   catch(err){
       console.log(err.message)
   }
   
```
--------------
#### Generate a text:
```md
http://localhost:8000/user/texts/create
```
Example request
```js
   try{
     const endpointUrl = "http://localhost:8000/user/texts/create" 
     const requestBody = {
         prompt:"your prompt here"
     }
     const response = await fetch(endpointUrl, {method:"POST", headers:{'Authorization':'token here'}, body:JSON.stringfy(requestBody)});
     const data = await res.json()
     console.log(data)
    }
   catch(err){
       console.log(err.message)
   }
   
```
#### Get all the texts related to the user:
```md
http://localhost:8000/user/texts/all
```
Example request
```js
   try{
     const endpointUrl = "http://localhost:8000/user/texts/all" 
     const response = await fetch(endpointUrl, {method:"GET", headers:{'Authorization':'token here'}});
     const data = await res.json()
     console.log(data)
    }
   catch(err){
       console.log(err.message)
   }
   
```
#### Get text by text id:
```md
http://localhost:8000/user/texts/find
```
Example request
```js
   try{
     const endpointUrl = "http://localhost:8000/user/texts/find" 
     const requestBody = {
         id:"id"
     }
     const response = await fetch(endpointUrl, {method:"POST", headers:{'Authorization':'token here'}, body:JSON.stringfy(requestBody)});
     const data = await res.json()
     console.log(data)
    }
   catch(err){
       console.log(err.message)
   }
   
```
#### Delete Text:
```md
http://localhost:8000/user/texts/delete
```
Example request
```js
   try{
     const endpointUrl = "http://localhost:8000/user/texts/delete" 
     const requestBody = {
         id:"id"
     }
     const response = await fetch(endpointUrl, {method:"DELETE", headers:{'Authorization':'token here'}, body:JSON.stringfy(requestBody)});
     const data = await res.json()
     console.log(data.message)
    }
   catch(err){
       console.log(err.message)
   }
   
```

Make sure to replace `"HERE"` and `"token here"` with actual values as needed in your `.env` file and API requests. Also, complete the documentation for the remaining routes following the same pattern.

------------------------
# License
###### &copy; 2023 All rights reserved by Sithika Dangampala
