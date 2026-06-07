const user = require("../model/user");
const jwt = require('jsonwebtoken');

//post data
exports.sedata = async (req, res) => {
    try {

        const { Name, Email, password } = req.body;

        const datainsert = new user({
            Name,
            Email,
            password
        });

        const sav = await datainsert.save();

        const token = jwt.sign(
            {
                id: sav._id,
                email: sav.Email
            },
            process.env.JWT_SECRET || "mysecretkey",
            {
                expiresIn: "1d"
            }
        );

        res.status(201).json({
            message: "User Registered",
            token,
            save: sav
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: err.message
        });
    }
};



//Login
exports.login = async (req, res) => {
    try {

        const { Email, password } = req.body;

        const checkUser = await user.findOne({ Email });

        if (!checkUser) {
            return res.status(404).json({message: "User not found" });
        }

        if (checkUser.password !== password) {
            return res.status(401).json({message: "Invalid Password" });
        }

        const token = jwt.sign(
            {
                id: checkUser._id,
                email: checkUser.Email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({
            message: "Login Successful",
            token
        });

    } catch (err) {
        res.status(500).json({
            message: "Server Error"
        });
    }
};


//get data

exports.getstore = async(req,res)=>{
    try
    {
        var show = await user.find()

        if(!show)
        {
            res.status(404).json('data not get sucessfuly')
        }else
        {
            res.status(404).json({message:'data get sucessfully',da:show})
        }
    }catch(err)
    {
        res.status(404).json('data not found')
    }
}


//update data

exports.pudata = async(req,res)=>{
    try
    {
        const{id}=req.params;

        const up = await user.findByIdAndUpdate(id,req.body ,{new:true})

        if(!up)
        {
            res.status(200).json({message :'data not a update'})
        }else
        {
            res.status(200).json({message:'update data sucessfull',up})
        }
    }catch(err)
    {
        res.status(404).json('not a found',err)
    }
}


//delete data
exports.del = async(req,res)=>
{
    try
    {
        const{id}=req.params;

        const dee =await user.findByIdAndDelete(id);

        if(!dee)
        {
            res.status(200).json({message:'data not a delete'})
        }else
        {
            res.status(200).json({message:'delete data sucessfull',dee})
        }

    }catch(err)
    {
        res.status(404).json('not a found',err)
    }
}







