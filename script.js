function calculateResult(){
let n=document.getElementById("subjects").value;

let i;
let total=0;
for(i=0;i<n;i++)
{
let x=parseFloat(prompt("Enter the subject No."+(i+1)));
total+=x;
}
let average=total/n;
let grade;

let r=document.getElementById("result").innerHTML="Total marks"+total+"<br/>"+
}