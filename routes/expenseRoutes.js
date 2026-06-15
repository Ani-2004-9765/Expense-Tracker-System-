const express = require("express");
const router = express.Router();

const {
    addExpense,
    showExpenses,
    editExpensePage,
    updateExpense,
    deleteExpense,
    dashboard
} = require("../controllers/expenseController");

router.get("/dashboard", dashboard);

router.get("/addExpense", (req, res) => {
    res.render("addExpense");
});

router.post("/addExpense", addExpense);

router.get("/expenseList", showExpenses);

router.get("/editExpense/:id", editExpensePage);

router.post("/updateExpense/:id", updateExpense);

router.get("/deleteExpense/:id", deleteExpense);

module.exports = router;