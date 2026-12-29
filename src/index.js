import dns from "node:dns";
import dotenv from "dotenv";
import connectDB from "./db/index.js";

// Workaround for Windows DNS resolution
dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config();

connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`server is running at port:${process.env.PORT}`);
    })
})
.catch((err)=>{
    console.log("MONGO db connection failed !!!",err);
})