const { after } = require('node:test')
const model = require('../models/poduct-model')

async function getAllProducts(req,res){
    try{
    const name = req.query.name;
    const filter = name? {name:{$regex:name,$options:'i'}}:{}
    const result = await model.find(filter)
     return res.status(200).json({message:"Products Fetched Sucessfully!",result,"totalRecords:":result.length})
    }catch(err){
        console.log(err)
    }
}
async function createNewProduct(req,res) {
    try{
      const product = await model.create(req.body)
      return res.status(201).json({message:"Product Create!",product});
    }catch{
        console.log('Error Occured!')
    } 
}
async function updateProduct(req,res){
     try{
        const id = req.params.id;
        const result = await model.findByIdAndUpdate(id,req.body,{
            returnDocument:"after"
        }) 
        res.status(201).json({message:"User Updated!",result})

    }catch{
         console.log('error occured!')
    }
}
async function deleteProduct(req,res){
    try{
    const id = req.params.id;
    const result = await model.findByIdAndDelete(id);
    return res.json({message:"product deleted",result})
}catch(err){
   console.log('Error Occured!',err.message)
}
}
module.exports = {
    getAllProducts,
    createNewProduct,
    updateProduct,
    deleteProduct
}