const Expense = require("../models/Expense");

const addExpense = async (req, res) => {
    try {

        const { title, category, amount, date, description } = req.body;

        await Expense.create({
            title,
            category,
            amount,
            date,
            description,
            userId: req.session.userId
        });

        res.redirect("/expenseList");

    } catch (error) {
        console.log(error);
    }
};

const showExpenses = async (req, res) => {

    try {

        const expenses = await Expense.find({
            userId: req.session.userId
        });

        res.render("expenseList", { expenses });

    } catch (error) {
        console.log(error);
    }

};

const editExpensePage = async (req, res) => {

    try {

        const expense = await Expense.findById(req.params.id);

        res.render("editExpense", { expense });

    } catch (error) {
        console.log(error);
    }

};

const updateExpense = async (req, res) => {

    try {

        const { title, category, amount, date, description } = req.body;

        await Expense.findByIdAndUpdate(req.params.id, {
            title,
            category,
            amount,
            date,
            description
        });

        res.redirect("/expenseList");

    } catch (error) {
        console.log(error);
    }

};

const deleteExpense = async (req, res) => {

    try {

        await Expense.findByIdAndDelete(req.params.id);

        res.redirect("/expenseList");

    } catch (error) {
        console.log(error);
    }

};

const dashboard = async (req, res) => {

    try {

        const expenses = await Expense.find({
            userId: req.session.userId
        });

        let totalExpense = 0;

        expenses.forEach((expense) => {
            totalExpense += expense.amount;
        });

        res.render("dashboard", {
            totalExpense
        });

    } catch (error) {
        console.log(error);
    }

};

module.exports = {
    addExpense,
    showExpenses,
    editExpensePage,
    updateExpense,
    deleteExpense,
    dashboard
};