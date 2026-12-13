import express from "express";
import { createTransaction, getTransactions,deleteTransaction,getTransactionById,updateTransaction } from "../controllers/transactionController.js";
import {authenticateToken} from "../middleware/authMiddleware.js";
const router=express.Router();

// Create a new transaction
router.post("/", authenticateToken, createTransaction);
router.get("/", authenticateToken, getTransactions);
router.get("/:id", authenticateToken, getTransactionById);
router.put("/:id", authenticateToken, updateTransaction);
router.delete("/:id", authenticateToken, deleteTransaction);   

export default router;