const Entry = require("../Model/Entry");

exports.setEntry = (req, res, _) => {
    let { description, incoming, incomeCategory, outgoing, expenseCategory, payment, note, type } = req.body;

    if (type === 'income') {
        if (incoming == 0 && incomeCategory == null) {
            return res.json({
                success: false,
                message: "Register unSuccessfully"
            })
        }
        outgoing = 0;
        expenseCategory = null;
    } else {
        if (outgoing == 0) {
            return res.json({
                success: false,
                message: "Register unSuccessfully"
            })
        }
        incoming = 0
        incomeCategory = null;
    }

    const registerEntry = new Entry({
        description: description,
        payment: payment,
        type: type,
        income: incoming,
        incomeCategory: incomeCategory,
        expense: outgoing,
        expenseCategory: expenseCategory,
        note: note,
    });

    registerEntry
        .save()
        .then(() => {
            res.json({
                success: true,
                message: "Register Successfully"
            })
        })
        .catch(err => {
            res.json({
                success: false,
                message: "Register unSuccessfully"
            })
            console.log(err)
        })

};

exports.getEntry = (req, res, _) => {
    Entry
        .find()
        .then(abc => {
            console.log(abc);
            res.send(abc)
        })
        .catch(err => console.log(err))
}
/*
{
  description: "Maiores minus eum il",
  incoming: 973,
  incomeCategory: "rent",
  outgoing: null,
  expenseCategory: "",
  payment: "cash",
  note: "Aut quia vero assume",
  type: "income",
}
*/