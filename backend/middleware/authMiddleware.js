import jwt from 'jsonwebtoken';

/**
 * Authentication Middleware
 * Protects routes by verifying the JSON Web Token (JWT) sent in the request header.
 */
const protect = async (req, res, next) => {
    let token;

    // 1. Check if the Authorization header exists and starts with 'Bearer'
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // 2. Extract the token from the header (Format: "Bearer <token>")
            token = req.headers.authorization.split(' ')[1];

            // 3. Verify the token using the secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret_for_dev');

            // 4. Attach the decoded user payload to the request object
            // (This payload usually contains the user ID and role, matching the frontend's mock)
            req.user = decoded;

            // 5. Proceed to the next middleware or route handler
            next();
        } catch (error) {
            console.error('JWT Verification Failed:', error.message);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    // 6. If no token was found
    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token provided' });
    }
};

export { protect };
