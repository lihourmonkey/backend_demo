const { default: mongoose } = require('mongoose');

const schema = new mongoose.Schema({
    title: {
        type: String,
        require: true
    },
    price: {
        type: Number,
        require: true
    },
    description: {
        type: String
    }
},{
    timestamps : true
})

// schema.index({
//     title: 'text',
//     description: 'text'
// },{
//     default_language: 'none'
// })

const Product = mongoose.model('Product',schema)

module.exports = Product