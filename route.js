const { Router } = require("express");
const { create, data,edit, update, remove } = require("./controller");

const broute = Router();



broute.get("/product", data);
broute.post("/create", create);
broute.patch("/update/:id", update)
broute.put("/update/:id", edit)
broute.delete("/delete/:id", remove)

module.exports = {broute};