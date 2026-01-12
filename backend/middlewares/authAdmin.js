import jwt from 'jsonwebtoken';

// admin authentication middleware
const authAdmin =async (req, res, next) => {
    try {
        // Get the token from the request headers
        const {atoken} = req.headers;
        if (!atoken) {
            return res.json({success: false, message: 'Not Authorized Login Again '});
        }
        // Verify the token
        const token_decoded = jwt.verify(atoken, process.env.JWT_SECRET);
        
        if (token_decoded!==process.env.ADMIN_EMAIL+process.env.ADMIN_PASSWORD) {
            return res.json({success: false, message: "Not Authorized Login Again"});
        }

        next()

        // If token is valid, proceed to the next middleware or route handler
        
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message});  

    }

}

export default authAdmin;

// This middleware will be used to protect admin routes