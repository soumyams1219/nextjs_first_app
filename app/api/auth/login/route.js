import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req){
    try{
        const {email,password} = await req.json();
        await connectDB();
        console.log("MongoDB connected");
        const user = await User.findOne({email});
        if(!user)
            return new Response(JSON.stringify({message:"Invalid email or password"}),{status:400});

        const ismatch = await bcrypt.compare(password,user.password);
        if(!ismatch)
            return new Response(JSON.stringify({message:"Invalid email or password"}),{status:400});
        const token = jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"1d"})
        return new Response(JSON.stringify({token,user:{name:user.name,email:user.email}}),{status:200});
    }
    catch(error){
        return new Response(JSON.stringify({message:error.message}),{status:500});
    }
}