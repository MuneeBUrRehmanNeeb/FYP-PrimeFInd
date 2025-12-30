import { emailBothSides } from '../utils/nodemailer.js';
import { userContactRequest,userContactRequestConfirm } from '../models/message.templates.js';
const contactUsController=async(req,res)=>{
        try {
            console.log("htting contct us")
            const {email,name,message} = req.body;
            console.log(name)
            const user={email,name};
            const contentForCompany=userContactRequest(user,message)
            const contentForUser=userContactRequestConfirm(user,message)
            const ress = emailBothSides(email,contentForUser,contentForCompany);
            res.status(200).send("email sent successful");
        } catch (error) {
            console.log(error)
            res.send(error)
        }
        }
export {contactUsController}