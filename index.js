const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const model = require('./models/poduct-model')
const app = express()
dotenv.config();
app.use(express.json())

const PORT = process.env.PORT || 3000
const MONGOURI = process.env.MONGO_URI
if(!MONGOURI){
    console.error('Mongo Url is missing!')
    process.exit(1)
}
app.get('/products',async(req,res)=>{
    try{
    const result = await model.find({})
     return res.status(200).json({message:"Products Fetched Sucessfully!",result})
    }catch(err){
        console.log(err)
    }
   
})

app.post('/create',async(req,res)=>{
    try{
      const product = await model.create(req.body)
      return res.status(201).json({message:"Product Create!",product});
    }catch{
        console.log('Error Occured!')
    }
})

app.put('/product/:id',async(req,res)=>{
    try{
        const id = req.params.id;
        const result = await model.updateOne({_id:id},{$set:req.body});
        if(result.matchedCount === 0){
            return res.status(404).json({message:"Product Not Found!"})
        }

        res.status(201).json({message:"User Updated!"})

    }catch{
         console.log('error occured!')
    }
})

app.delete('/product/:id',async(req,res)=>{
    try{
    const id = req.params.id;
    const result = await model.deleteOne({_id:id});
    if(result.deletedCount === 0){
        return res.status(404).json({message:"Product not found!"})
    }
    res.json({message:"product deleted"})
}catch{
   console.log('Error Occured!')
}
})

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