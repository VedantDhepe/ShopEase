import ErrorHandler from '../utils/errorHandler.js' // Used to handle the mongoose id error and validation error (When error reached to the mongodb.)

export default (err, req, res, next)=>{
    let error = {
        statusCode : err?.statusCode || 500,
        message : err?.message || "Internal Server Error",
    };


    // Handle Invalid Mongoose Id Error (interaction from mongodb)
    if(err.name === "CastingError"){
        const message = `Resource not Found. Invalid : ${err?.path}`;
        error = new ErrorHandler(message, 404);
    }

    // Handle  Validation Error (interaction from mongodb)
    if(err.name === "ValidationError"){
        const message = Object.values(err.errors).map((value)=>value.message);
        error = new ErrorHandler(message, 400); 
    }

    //Handle Mongoose Duplicate Key error
    if(err.code ===1100){
        const message = `Duplicate ${Object.keys(err.keyValue)} entered`;
        error = new ErrorHandler(message, 400);
    }

    //Handle Wrong jwt error
    if(err.name === "JsonWebTokenError"){
        const message = `Json Web Token is invalid. Try Again!!!`;
        error = new ErrorHandler(message, 4000);
    }



    //Handle expired JWT error
    if(err.name ==="TokenExpiredError"){
        const message = `Json  Web Token is expired. Try Again!!!`;
        error = new ErrorHandler(message, 400);
    }

    if(process.env.NODE_ENV == "production"){
        res.status(error.statusCode).json({
        message: error.message,
       });
    }
    
    else if(process.env.NODE_ENV == "development"){
        res.status(error.statusCode).json({
            message: error.message,
            error : err,
            stack : err?.stack,
        });
    }
}