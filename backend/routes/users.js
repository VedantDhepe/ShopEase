import express from 'express'
import { registerUser, loginUser, logoutUser, forgotPassword, resetPassword, getUserProfile, updateUserPassword} from "../controllers/userControllers.js"
import {isAuthenticatedUser} from "../middlewares/auth.js"
const router = express.Router();


// Register User
router.route("/register").post(registerUser);

// Login User
router.route("/login").post(loginUser);

//Logout User
router.route("/logout").get(logoutUser);

//Forgot Password
router.route("/password/forgot").post(forgotPassword);

//Reset Password 
router.route("/password/reset/:token").put(resetPassword);

//Get current user profile
router.route("/me").get(isAuthenticatedUser, getUserProfile);

//Update User Password
router.route("/password/update").put(isAuthenticatedUser, updateUserPassword);

//Export the router
export default router;   