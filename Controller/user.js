const User = require('../Model/User');
const bcryptjs = require('bcryptjs')


exports.formSubmit = (req, res, _) => {
    const { name, email, username, password, phone, dob, gender, address } = req.body;

    User.findOne({ email })
        .then(user => {
            if (user) return Promise.reject({ type: 'userExists' });

            return bcryptjs.hash(password, 12);
        })
        .then(hashPassword => {
            const newUser = new User({
                name,
                email,
                username,
                password: hashPassword,
                phone,
                dob,
                gender,
                address,
            });

            return newUser.save();
        })
        .then(() => {
            console.log("User saved to db");
            res.json({
                success: true,
                message: "Form data received successfully",
                data: req.body
            });
        })
        .catch((err) => {
            if (err?.type === 'userExists') {
                return res.json({
                    success: false,
                    message: "userExists"
                });
            }

            console.error("Error saving user:", err);
            res.json({
                success: false,
                message: "Something went wrong",
            });
        });

}

exports.getUser = (req, res) => {
    // console.log(req.body);
    const userId = req.body.fetchUserId;
    User.findOne({ _id: userId })
        .then(user => {
            console.log(user)
            res.json({
                success: true,
                message: "User found Successfully",
                // data: JSON.stringify({ user })
                data: user
            });
        })
        .catch(e => console.error(e))
}

exports.userData = (req, res) => {
    res.send("This is from user side");
}

