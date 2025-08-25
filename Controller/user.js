
exports.formSubmit = (req, res, _) => {
    console.log('=== FORM DATA RECEIVED ===');
    console.log('Request Body:', req.body);
    // console.log('Request Headers:', req.headers);
    console.log('========================');

    res.json({
        success: true,
        message: "Form data received successfully",
        data: req.body
    });
}