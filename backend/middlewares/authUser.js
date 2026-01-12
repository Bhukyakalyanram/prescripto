import jwt from 'jsonwebtoken';

// user authentication middleware
const authUser =async (req, res, next) => {
    try {
        // Get the token from the request headers
        const {token} = req.headers
        if (!token) {
            return res.json({success: false, message: 'Not Authorized Login Again '})
        }
        
        const token_decoded = jwt.verify(token,process.env.JWT_SECRET)
        req.userId=token_decoded.id
        next()

        // If token is valid, proceed to the next middleware or route handler
        
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message});  

    }

}

export default authUser;

// This middleware will be used to protect admin routes