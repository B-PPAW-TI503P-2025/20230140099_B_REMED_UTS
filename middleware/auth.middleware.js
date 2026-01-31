const authMiddleware = (req, res, next) => {
    // Check for role in headers
    const userRole = req.headers['x-user-role'];
    const userId = req.headers['x-user-id'];

    // Attach to request object for easy access
    req.user = {
        role: userRole,
        id: userId
    };

    next();
};

const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied: Admin role required' });
    }
};

const isUser = (req, res, next) => {
    if (req.user && req.user.role === 'user') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied: User role required' });
    }
};

module.exports = {
    authMiddleware,
    isAdmin,
    isUser
};
