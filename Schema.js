const mongoose = require("mongoose");

const BookSchema = mongoose.Schema(
    {
        title:{
            type:String,
        },
        price:
        {
             type:Number,
    
        },
        author:{
             type:String,
        },
        year:{
            type:Number,
        },
        genre:{
            type:String
        }
    }
)

let Book = mongoose.model("Book",BookSchema );
module.exports = {Book};