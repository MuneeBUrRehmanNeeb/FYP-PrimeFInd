import jwt from 'jsonwebtoken'
const secret = process.env.JWT_SECRET || "$PrimeFind"
const generateToken =(user)=>{
return jwt.sign({user},secret)
}
const verifyToken =(token)=>{
    return jwt.verify(token,secret)
}
export{generateToken,verifyToken}
