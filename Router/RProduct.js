const express = require('express')
const routerProduct = express.Router()
const {create,update,read}=require('../Controller/CProduct')
routerProduct.route('/create').get(create)
routerProduct.route('/read').get(read)
routerProduct.route('/update').get(update)

module.exports=routerProduct