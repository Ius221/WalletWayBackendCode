const User = require('../Model/User');


exports.formSubmit = (req, res, _) => {


    const { name, email, username, password, phone, dob, gender, profile_image, country } = req.body;

       const user = new User({
        name: name,
        email: email,
        username: username,
        password: password,
        phone: phone,
        dob: dob,
        gender: gender,
        profile_image: profile_image,
        country: country,
    });
    user
    .save()
    .then(()=>{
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
        console.log(err)
    });


  
}
/*
: "Giovanna Jast",
: "",
: "",
: "aaaa",
confirm_password: "aaaa",
: "695-686-27",
: "",
: "",
: "https://mockmind-api.uifaces.co/content/human/80.jpg",
: "",
accept_terms: false,
*/