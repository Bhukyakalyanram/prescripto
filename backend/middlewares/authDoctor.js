import jwt from 'jsonwebtoken';

// doctor authentication middleware
const authDoctor =async (req, res, next) => {
    try {
        // Get the token from the request headers
        const {dtoken} = req.headers
        if (!dtoken) {
            return res.json({success: false, message: 'Not Authorized Login Again '})
        }
        
        const token_decoded = jwt.verify(dtoken,process.env.JWT_SECRET)
        req.docId=token_decoded.id
        next()

        // If token is valid, proceed to the next middleware or route handler
        
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message});  

    }

}

export default authDoctor;

// This middleware will be used to protect admin routes