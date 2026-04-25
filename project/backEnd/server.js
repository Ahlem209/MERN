const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

const ExpenseSchema = new mongoose.Schema({
title:String,
amount:Number,
category:String,
date:String
});

const Expense = mongoose.model("Expense", ExpenseSchema);


// GET all expenses
app.get("/expenses", async(req,res)=>{
const expenses = await Expense.find();
res.json(expenses);
});


// ADD expense
app.post("/expenses", async(req,res)=>{
const newExpense = new Expense(req.body);
await newExpense.save();
res.json(newExpense);
});


// UPDATE
app.put("/expenses/:id", async(req,res)=>{
const updated= await Expense.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);
res.json(updated);
});


// DELETE
app.delete("/expenses/:id", async(req,res)=>{
await Expense.findByIdAndDelete(req.params.id);
res.json({message:"Deleted"});
});

const PORT=process.env.PORT || 5000;

app.listen(PORT,()=>{
console.log("Server running");
});