import mongoose from "mongoose"
import Product from "../models/product.js"
import products from "./data.js";
const seedProduct = async()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/shopit-v2");

        await Product.deleteMany();

        console.log("Products are Deleted");

        const addProducts = await Product.insertMany(products);

        console.log("Products are seeded");
    }
    catch(err){
        console.log("this is error message : \t "  + err.message);
        process.exit(); 
    }
};

seedProduct();