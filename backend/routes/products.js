import {getProducts, newProduct, getProductDetails, updateProduct, deleteProduct} from "../controllers/productControllers.js"
import express from "express"
import { isAuthenticatedUser, authorizedRoles } from '../middlewares/auth.js';
const router = express.Router();


//Get all Products 
router.route("/products").get(isAuthenticatedUser, getProducts);

//Get Single Product Details
router.route("/products/:id").get(isAuthenticatedUser, getProductDetails);

//Admin creates Product
router.route("/admin/products").post(isAuthenticatedUser, authorizedRoles("admin"), newProduct);

//Admin updates Product
router.route("/admin/products/:id").put(isAuthenticatedUser, authorizedRoles("admin"), updateProduct)

//Admin deletes Product
router.route("/admin/products/:id").delete(isAuthenticatedUser, authorizedRoles("admin"), deleteProduct);

export default router;