const { response } = require("../app")

exports.create = async(req,res) => {
    try {
        return res.json({
            status:"200",
            message:"Success"
        })
    } catch (error) {
        return res.json({
            status:'400',message:"Error"
        })
    }
}
exports.read = async(req,res) => {
    try {
        return res.json({
            status:"200",
            message:"Success"
        })
    } catch (error) {
        return res.json({
            status:'400',message:"Error"
        })
    }
}
exports.update = async(req,res) => {
    try {
        return res.json({
            status:"200",
            message:"Success"
        })
    } catch (error) {
        return res.json({
            status:'400',message:"Error"
        })
    }
}
exports.delete = async(req,res) => {
    try {
        return res.json({
            status:"200",
            message:"Success"
        })
    } catch (error) {
        return res.json({
            status:'400',message:"Error"
        })
    }
}