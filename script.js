// Initialize user info and balance
if(!localStorage.getItem("userName")) localStorage.setItem("userName","Demo User");
if(!localStorage.getItem("balance")) localStorage.setItem("balance",5240);
if(!localStorage.getItem("pending")) localStorage.setItem("pending",JSON.stringify([]));

// LOGIN
function login(){
let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let pass = document.getElementById("password").value;
if(name && email && pass){
localStorage.setItem("userName", name);
window.location = "dashboard.html";
}else{
alert("Fill all fields");
}
}

// DASHBOARD
let welcomeName = document.getElementById("welcomeName");
let bal = document.getElementById("balance");
if(welcomeName) welcomeName.innerText = "Good Morning, "+localStorage.getItem("userName");
if(bal) bal.innerText = "$" + localStorage.getItem("balance");

// SPENDING CHART (optional)
const ctx = document.getElementById('spendChart');
if(ctx){
new Chart(ctx,{
type:'line',
data:{
labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
datasets:[{label:'Spending',data:[120,90,150,80,200,75,60],borderWidth:2}]
},
options:{responsive:true}
});
}

// SEND MONEY
function sendMoney(){
let name = document.getElementById("name").value;
let account = document.getElementById("account").value;
let amount = parseFloat(document.getElementById("amount").value);
let note = document.getElementById("note").value;
let balance = parseFloat(localStorage.getItem("balance"));

if(name && account && amount){
if(amount>balance){alert("Insufficient Balance");return;}
window.location = "pending.html";
document.getElementById("msg").innerHTML = "Processing Transfer...";
setTimeout(()=>{
balance -= amount;
localStorage.setItem("balance", balance);
// save pending transfer
let pending = JSON.parse(localStorage.getItem("pending"));
pending.push({name,account,amount,note,status:"Pending"});
localStorage.setItem("pending",JSON.stringify(pending));
document.getElementById("msg").innerHTML = "Transfer Submitted ✔ <br>Status: Pending";
},1500);
}else{alert("Fill all fields");}
}

// PENDING PAGE
let pendingList = document.getElementById("pendingList");
if(pendingList){
let pending = JSON.parse(localStorage.getItem("pending"));
if(pending.length===0) pendingList.innerHTML = "";
pending.forEach((t,i)=>{
pendingList.innerHTML += `<div class="list-group-item d-flex justify-content-between align-items-center">
<div><b>${t.name}</b><br><small>${t.account} | ${t.note||""}</small></div>
<span class="badge bg-warning">${t.status}</span>
</div>`;;
else{
pendingList.innerHTML = "";
pending.forEach((t,i)=>{
pendingList.innerHTML += `<div class="list-group-item d-flex justify-content-between align-items-center">
<div><b>${t.name}</b><br><small>${t.account} | ${t.note||""}</small></div>
<span class="badge bg-warning">${t.status}</span>
</div>`;
});
}
}
