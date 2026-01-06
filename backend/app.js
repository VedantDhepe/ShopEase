import express from 'express'
const app = express();
import dotenv from 'dotenv'
import {connectDatabase} from './dbConnect.js'
import errorMiddleware from './middlewares/errors.js'
import cookieParser from 'cookie-parser'



dotenv.config({path:"./config/config.env"});


//Connecting to Database 
connectDatabase();
 
//Handle Uncaugh Exceptions
process.on("uncaughtExceptions", (err)=>{
    console.log(`Error : ${err}`);
    console.log("Shutting down due to uncaught Exception");
    process.exit(1);
});

app.use(express.json());
app.set('query parser', 'extended');
app.use(cookieParser());



import productRoutes from "./routes/products.js";
import userRoutes from "./routes/users.js";


app.use("/api/v1", productRoutes);
app.use("/api/v1", userRoutes);



// Error handling 
app.use(errorMiddleware)

const server = app.listen(process.env.PORT, ()=>{
    console.log(`The server is running on the Port ${process.env.PORT} in ${process.env.NODE_ENV} mode`);
});

// Handle Unhandled Promise Rejection
process.on("handledRejection", (err) =>{
    console.log(`Error : ${err}`);
    console.log("Shutting down server due to unhandled Promise Rejection");
    server.close(()=>{
        process.exit(1);
    });
});