const User = require('../Model/User');
const bcryptjs = require('bcryptjs')


exports.formSubmit = (req, res, _) => {
    const { name, email, username, password, phone, dob, gender, profile_image, country } = req.body;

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
                profile_image,
                country,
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
