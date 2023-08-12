import jwt from 'jsonwebtoken'
import { prisma } from '../config/prisma.js'
import Response from '../schemas/response.js'

async function Auth(req, res, next) {
    try {
        let tk = req.headers.authorization
        tk = tk.trim()
        const decoded = jwt.verify(tk, process.env.JWT_SECRET)
        if(!decoded.email)throw new Error("custom - 409 - unauthorized");
        const usersexsists = await prisma.users.findUnique({
            where: {
                email: decoded.email
            }
        })
        if (!usersexsists) throw new Error("custom - 401 - user doesn't exsists");
        req.user = {
            id: usersexsists.id,
            email: usersexsists.email,
            name: usersexsists.name
        }
        next()
    }
    catch (err) {

            return res.status(401).json(Response(401, err.message, []))

        }
    }

export{Auth}