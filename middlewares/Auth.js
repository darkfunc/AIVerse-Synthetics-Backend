import jwt from 'jsonwebtoken'
import { prisma } from '../prisma/prisma.js'
import Response from '../schemas/response.js'

async function Auth(req, res, next) {
    try {
        let tk = req.headers.authorization
        tk = tk.trim()
        const decoded = jwt.verify(tk, process.env.JWT_SECRET)
        const usersexsists = await prisma.users.findUnique({
            where: {
                email: decoded.email
            }
        })
        if (!usersexsists) throw new Error("401 - user doesn't exsists");
        req.user = {
            id: usersexsists.id,
            email: usersexsists.email,
            name: usersexsists.name
        }
        next()
    }
    catch (err) {
        console.log(err)
        let _err = err.message.split(' - ')
        let resp = Response(_err[0], _err[1], [])
        res.status(501).json(resp.response)
    }

}
export{Auth}