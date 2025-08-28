const User = require("../Model/User")

const userMiddleware = (req, res, next) => {
    if (!req.session.isLoggedIn) {
        // console.log('User not logged in - Session:', req.session);
        return res.status(401).json({
            success: false,
            message: "Unauthorized. Please log in first."
        });
    }

    if (!req.session.email) {
        console.log('No email in session - Session:', req.session);
        return res.status(401).json({
            success: false,
            message: "Session error. Please log in again."
        });
    }

    User.findOne({ email: req.session.email })
        .then(user => {
            if (!user) {
                console.log('User not found for email:', req.session.email);
                return res.status(401).json({
                    success: false,
                    message: "User not found. Please register first."
                });
            }

            console.log('User authenticated - ID:', user._id);
            // User authenticated - ID: new ObjectId('68aee23a59ad715f2d8df104')
            // User authenticated - ID: new ObjectId('68b043fe200ca240c8c8f88f')

            req.user = user;
            req.userId = user._id;
            next();
        })
        .catch(err => {
            console.error('Error in user middleware:', err);
            res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        })
}

module.exports = userMiddleware