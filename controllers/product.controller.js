const Product = require("../models/product.model")

const findAll = async (req,res) => {

    const docs = await Product.find();

    res.status(200).json({
        success: true,
        result: docs
    })
}

const create = async (req,res) => {

    const doc = await Product.create(req.body);

    res.status(201).json({
        success: true,
        result: doc
    })
}

const findOne = async (req,res) => {
    
    const id = req.params.id
    const doc = await Product.findById(id);

    res.status(200).json({
        success: true,
        result: doc
    })

}

const update = async (req,res) => {

    const id = req.params.id
    const doc = await Product.findByIdAndUpdate(id,req.body,{
        runValidators: true,
        new: true
    })

    res.status(201).json({
        success: true,
        result: doc
    })

}

const remove = async (req,res) => {

    const id = req.params.id
    const doc = await Product.findByIdAndDelete(id)

    res.status(200).json({
        success: true,
        message: "Delete successfully ! "
    })

}

module.exports = { create, findAll, findOne, update, remove}