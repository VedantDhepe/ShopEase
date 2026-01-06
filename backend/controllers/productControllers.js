import Product from "../models/product.js"
import ErrorHandler from '../utils/errorHandler.js'
import catchAsyncErrors from '../middlewares/catchAsyncErrors.js'
import APIFilters from "../utils/apiFilters.js";


// Get all Products 
export const getProducts = catchAsyncErrors  (async(req, res,) =>{

    // All products without search, filter, pagination, etc
    // const products = await Product.find(); 


    // Search, Filter
    const apiFilters = new APIFilters(Product, req.query).search().filter();
    let products = await apiFilters.query;
    let filteredProductsCount = products.length;


    // Pagination
    let resPerPage = 4;
    apiFilters.pagination(resPerPage);
    products = await apiFilters.query.clone();

    res.status(200).json({
        resPerPage,
        filteredProductsCount,
        products,
    })
});

// Get Single Product Details
export const getProductDetails = catchAsyncErrors(  async(req, res, next)=>{
    const product = await Product.findById(req?.params?.id);
    if(!product){
       return next(new ErrorHandler("Product not Found", 404));
    }
    res.status(200).json({
        product,
    })
});


// Create New Product => /api/v1/admin/products
export const newProduct = catchAsyncErrors( async(req, res)=>{
    req.body.user = req.user._id;
    const product = await Product.create(req.body);
    console.log(product);
    res.status(200).json({
        product : product,
    }
    );
});

// Update a Product => /api/v1/admin/products/:id
export const updateProduct = catchAsyncErrors( async(req,res)=>{
    let product = Product.findById(req.params?.id);
    if(!product){
       return next(new ErrorHandler("Product not Found", 404));
    }
    product = await Product.findByIdAndUpdate(req.params.id, req.body, {new : true});
    res.status(200).json({
        product,
    });
});

//Delete a Product => /api/v1/admin/products/:id
export const deleteProduct = catchAsyncErrors( async(req, res) =>{
    let product = Product.findById(req.params?.id);
    if(!product){
       return next(new ErrorHandler("Product not Found", 404));
    }

    await product.deleteOne();
    res.status(200).json({
        message : "Product Deleted",
    });
});