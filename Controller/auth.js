exports.postUserLogin = (req, res, user) => {
    req.session.isLoggedIn = true;
    console.log("You call post login method which is me", req.body);
    res.json({
        success: true,
        message: "You successfullly call post method from backend ",
        isLoggedIn: !!req.session.isLoggedIn
    });

}

exports.getUserLogin = (req, res, user) => {
    console.log("You get login method", req.session.isLoggedIn);
    res.json({
        success: true,
        message: "You successfullly call get method :>",
        isLoggedIn: !!req.session.isLoggedIn,
        data: true,
    });
}