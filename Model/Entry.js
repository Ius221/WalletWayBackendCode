const mongoose = require('mongoose')

const Schema = mongoose.Schema;

const setEntry = new Schema({
    description:{
        type:String,
        required:true
    },
    payment:{
        type:String,
        required:true,
    },
    type:{
        type:String,
        required:true,
    },
    income: Number,
    incomeCategory: String,
    expense:Number,
    expenseCategory:String,
    note:String
})

module.exports = mongoose.model('Entry', setEntry)