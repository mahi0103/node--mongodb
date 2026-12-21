const express = require('express')
const router  = express.Router();
const model = require('../models/poduct-model')
const {getAllProducts,createNewProduct,updateProduct,deleteProduct} = require('../controller/product')

router.get('/',getAllProducts)
      .post('/',createNewProduct)
      .put('/:id',updateProduct)
      .delete('/:id',deleteProduct)

module.exports = router;