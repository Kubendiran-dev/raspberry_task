import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import router from "./routes/userRoutes.js"

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())

connectDB()

app.use("/api/customer",router)

app.listen(process.env.PORT,()=>{
    console.log(`Server running on port ${process.env.PORT}`)
})

//http://localhost://api/customer