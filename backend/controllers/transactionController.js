import Transaction from "../models/Transaction.js";

// Create a new transaction
export const createTransaction = async (req, res) => {
    try {
        const { title, amount, type, category, description, date } = req.body;
        const transaction = new Transaction({ title, amount, type, category, description, date,user:req.user.userId });
         // Assuming the user ID is stored in req.user after authentication
        transaction.user = req.user.userId;
        await transaction.save();
        res.status(201).json({ success: true, data: transaction });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }}
export const getTransactions = async (req, res) => {
    try {
        console.log("Logged-in user:", req.user.userId);

        const transactions = await Transaction.find({
            user: req.user.userId
        }).sort({ date: -1 });

        console.log("Transactions found:", transactions.length);

        res.status(200).json({
            success: true,
            data: transactions
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getTransactionById = async (req, res) => {
    try {
        const transaction = await Transaction.findById( {_id:req.params.id,
            user: req.user.userId} );
        if (!transaction) {
            return res.status(404).json({ success: false, message: "Transaction not found" });
        }
        res.status(200).json({ success: true, data: transaction });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
export const updateTransaction = async (req, res) => {
    try {
        const { title, amount, type, category, description, date } = req.body; 
        const transaction = await Transaction.findOneAndUpdate(
            { _id: req.params.id, user: req.user.userId },
            { title, amount, type, category, description, date },
            { new: true, runValidators: true }
        );
        if (!transaction) {
            return res.status(404).json({ success: false, message: "Transaction not found" });
        }
        res.status(200).json({ success: true, data: transaction });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }

};

export const deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user.userId });
        if (!transaction) {
            return res.status(404).json({ success: false, message: "Transaction not found" });
        }
        res.status(200).json({ success: true, message: "Transaction deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
