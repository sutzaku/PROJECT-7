const express = require('express')
const router = express.Router()

const productRouter = require('../controller/basoController')
const usersRouter = require('../controller/userController')
const auth = require('../middleware/auth')

router.get('/product', productRouter.getProduct)
router.get('/product/:id', productRouter.getProductById)
router.post('/product', productRouter.postProduct)
router.put('/product/:id', productRouter.putProduct)
router.delete('/product/:id', productRouter.deleteProduct)

router.get('/users', auth, usersRouter.getUser)
router.get('/users/:id', auth,usersRouter.getUserByID)
router.post('/register', usersRouter.register)
router.put('/users/:id', auth, usersRouter.putUser)
router.delete('/users/:id', auth, usersRouter.deleteUser)

module.exports= router
