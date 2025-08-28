const User = require("../Model/User")

const userMiddleware = (req, res, next) => {

    if (!req.session.isLoggedIn) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized. Please log in first."
        });
    }

    User.findOne({ email: req.session.email })
        .then(user => {
            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: "User Not found."
                });
            }

            req.user = user;
            next();
        })
        .catch(err => console.error(err))
}

module.exports = userMiddleware