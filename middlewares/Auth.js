import jwt from 'jsonwebtoken'
import { prisma } from '..'
import Response from '../schemas/response'

async function Auth(req, res, next) {
    try {
        let tk = req.headers.authorization
        tk = tk[tk.length - 1]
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
        console.log(Response(_err[0], _err[1], []))
    }

}
export{Auth}