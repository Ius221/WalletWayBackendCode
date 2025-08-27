const User = require('../Model/User');
const bcryptjs = require('bcryptjs')


exports.formSubmit = (req, res, _) => {
    const { name, email, username, password, phone, dob, gender, profile_image, country } = req.body;

    bcryptjs.hash(password, 12)
        .then(hashPassword => {
            const user = new User({
                name: name,
                email: email,
                username: username,
                password: hashPassword,
                phone: phone,
                dob: dob,
                gender: gender,
                profile_image: profile_image,
                country: country,
            });

            return user.save();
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
            res.json({
                success: false,
                message: "Failed",
            });
            console.error(err)
        });
}
