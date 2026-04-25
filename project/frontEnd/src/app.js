import React,{useState,useEffect} from "react";
import axios from "axios";

function App(){

const [title,setTitle]=useState("");
const [amount,setAmount]=useState("");
const [category,setCategory]=useState("");
const [expenses,setExpenses]=useState([]);

const API="http://localhost:5000/expenses";


useEffect(()=>{
fetchExpenses();
},[]);


const fetchExpenses=async()=>{
const res=await axios.get(API);
setExpenses(res.data);
};


const addExpense=async()=>{
await axios.post(API,{
title,
amount,
category,
date:new Date().toLocaleDateString()
});

setTitle("");
setAmount("");
setCategory("");

fetchExpenses();
};


const deleteExpense=async(id)=>{
await axios.delete(`${API}/${id}`);
fetchExpenses();
};


const total=expenses.reduce(
(sum,item)=>sum+Number(item.amount),
0
);

return(
<div>
<h1>Expense Tracker</h1>

<input
placeholder="Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<input
placeholder="Amount"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
/>

<input
placeholder="Category"
value={category}
onChange={(e)=>setCategory(e.target.value)}
/>

<button onClick={addExpense}>
Add
</button>

<h2>Total : {total} DT</h2>

<ul>
{expenses.map(exp=>(
<li key={exp._id}>
{exp.title} -
{exp.amount} DT -
{exp.category}

<button
onClick={()=>deleteExpense(exp._id)}
>
Delete
</button>

</li>
))}
</ul>

</div>
);

}

export default App;