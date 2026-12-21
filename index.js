const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const productRouter = require('./routes/prouduct')
const app = express()
dotenv.config();
app.use(express.json())
app.use("/product",productRouter)

const PORT = process.env.PORT || 3000
const MONGOURI = process.env.MONGO_URI
if(!MONGOURI){
    console.error('Mongo Url is missing!')
    process.exit(1)
}

async function init(){
    try{
        mongoose.connect(MONGOURI);
        console.log('DB connected!')
        app.listen(PORT,()=>{
            console.log('Server Connected!')
        })
    }catch(err){
        console.log('DB error',err.message)
    }
}

init();