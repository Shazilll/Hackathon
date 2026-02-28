/**
 * Role-Based Access Control (RBAC) Middleware.
 * 
 * Verifies if the authenticated user has the necessary permissions based 
 * on their `role` (Admin, Doctor, Patient) to access a specific route.
 * Note: Must be placed AFTER `authMiddleware.js` in the route definition.
 */
const requireRole = (...allowedRoles) => {
    return (req, res, next) => {
        // 1. Ensure the user object exists on the request
        if (!req.user || !req.user.role) {
            return res.status(401).json({
                message: 'Role validation failed: No user or role found in request.'
            });
        }

        // 2. Check if the user's role is in the array of allowed roles
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: `Forbidden: Route restricted to ${allowedRoles.join(', ')}. Your role is ${req.user.role}.`
            });
        }

        // 3. Allowed, proceed to the controller
        next();
    };
};

export { requireRole };
