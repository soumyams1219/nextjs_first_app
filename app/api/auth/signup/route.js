import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req){
    try{
        const {name,email,password} = await req.json();
        await connectDB();
        console.log("MongoDB connected");
        const existingUser = await User.findOne({email});
        if(existingUser)
            return new Response(JSON.stringify({message:"User already exists"}),{status:400});

        const hashed_pwd = await bcrypt.hash(password,10);
        const newUser = new User({name,email,password:hashed_pwd});
        await newUser.save();
        return new Response(JSON.stringify({message:"User registered successfully"}),{status:201});
    }
    catch(error){
        return new Response(JSON.stringify({message:error.message}),{status:500});
    }
}
