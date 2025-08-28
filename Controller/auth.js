const User = require('../Model/User')
const bcryptjs = require("bcryptjs")

exports.postUserLogin = (req, res, user) => {

    const { email, password } = req.body;

    if (email.trim() === '' || password.trim() === '') {
        console.log("Empty field return here");
        return res.json({
            success: false,
            message: "Field is empty"
        })
    }

    User.findOne({ email, })
        .then(user => {
            if (!user) {
                res.json({
                    success: false,
                    message: "Email not found"
                })
                return Promise.reject("stop the chain here")
            }

            req.session.userId = user._id;
            req.session.email = user.email;
            req.session.isLoggedIn = true;

            return bcryptjs.compare(password, user.password)
        })
        .then(isCorrect => {
            if (!isCorrect) {
                res.json({
                    success: false,
                    message: "Password is incorrect"
                })
                return Promise.reject("stop the chain")
            }
            req.session.isLoggedIn = true;
            req.session.email = email;
            res.json({
                success: true,
                message: "user Login Successfully",
                isLoggedIn: req.session.isLoggedIn
            })
            console.log(isCorrect, '<--------');
        })
        .catch(err => console.error(err))
}

exports.getUserLogin = (req, res) => {
    console.log("You get login method", req.session.isLoggedIn);
    res.json({
        success: true,
        message: "You successfullly call get method :>",
        isLoggedIn: !!req.session.isLoggedIn,
        data: true,
    });
}

exports.postUserLogout = (req, res, _) => {
    req.session.destroy(() => {
        res.json({
            success: true,
            message: 'Session Destroyed successfully'
        })
    });
}
