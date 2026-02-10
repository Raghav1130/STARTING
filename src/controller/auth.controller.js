const user = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const userModel = require('../models/user.model');


async function registerUser(req,res) {

    const {username, name, email, password, age = 'user' } = req.body

    const isUserAlreadyExists = await userModel.findOne({

        $or:[
            { username },
            { email }
        ]
    })

    if(isUserAlreadyExists){
        return res.status(409).json({
            message: 'USER ALREADY EXISTS....TRY OTHER CREDENTIALS....'
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({

        username,
        name,
        age,
        email,
        password: hash
    })

    const token = jwt.sign({
        id: user._id,

    }, process.env.JWT_SECRET)

    res.cookie ('registertoken',token)

    res.status(201).json({
        message: "YOUR ARE REGISTERED USER NOW...",
        user: {
            id: user._id,
            username: user.username,
            name: user.name,
            age: user.age,
            email: user.email
        }
    })
    
}

async function loginUser (req,res) {
    const { username, email, password } = req.body

    if(( !username && !email ) || !password) {
        return res.status(400).json({
            message: "USE CORRRECT EMAIL OR USERNAME ALONG WITH CORRECT PASSWORD...."
        })
    }

    const user = await userModel.findOne({

        $or:[
            { username },
            { email }
        ]        
    })

    if (!user) {
        return res.status(400).json({
            message:"CREATE YOUR ACCOUNT FIRST..."
        })
    }

    const isPasswordvalid = await bcrypt.compare(password, user.password)

    if(!isPasswordvalid) {
        return res.status(401).json({
            message: "INVALID PASSWORD PLEASE TRY AGAIN...."
        })
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role,
    }, process.env.JWT_SECRET)
    
    res.cookie('logintoken', token)


    res.status(200).json({
        message: "USER LOOGED IN SUCCESFULLY...",
        user:{
            id: user._id,
            username: user.username,
            name: user.name,
            age: user.age,
            email: user.email
        }
    })
}

module.exports = { registerUser, loginUser }