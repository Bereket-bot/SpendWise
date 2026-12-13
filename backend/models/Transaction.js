import mongoose from "mongoose";
const transactionSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true,
        min:0.01
    },
    type:{
        type:String,
        enum:["income","expense"],
    },
    category:{
        type:String,
        required:true   
    },
    description:{
        type:String,
        default:""
    },
    date:{
        type:Date,
        default:Date.now
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    } 

},
{ timestamps: true }
);
const Transaction=mongoose.model("Transaction",transactionSchema);      
export default Transaction;