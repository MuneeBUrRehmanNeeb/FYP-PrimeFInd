import mongoose from 'mongoose'
const OTPSchema = mongoose.Schema({
    email:
     { type: String,
       required: true,
        unique: true 
      },
    OTP:{
        type:String,
        required:true,
    },
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    confirmPassword:{
      type:String,
    },
    createdAt:
     { type: Date,
         default: Date.now(),}
         
})
OTPSchema.index({ createdAt: 1 }, { expireAfterSeconds: 10 * 60  });
const OTP = mongoose.model('otp',OTPSchema);
export default OTP;