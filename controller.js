const {Book} = require("./Schema")

const create = async (req,res) =>{
   let data = req.body;
    let result = await Book.create(data);
    res.send(result);
}

const data = async(req,res) =>{
    let result = await Book.find();
    res.send(result);
}

const update = async(req,res) => {
    let data = req.body;
    let {id} = req.params;

   let result = await Book.findByIdAndUpdate(id, data);
   res.send("Update Done...");
}
const edit = async(req,res) => {
    let data = req.body;
    let {id} = req.params;

   let result = await Book.findByIdAndUpdate(id, data);
   res.send("Update Done...");
}

const remove = async(req,res) => {
    let {id} = req.params;

   let result = await Book.findByIdAndDelete(id);
   res.send("Deleted...");
}


module.exports = {create, data, update, remove,edit};