import { useState } from "react";
function Contact(){
const[task,settasks]=useState([
{name:"task 1",status:"done"},
{name:"task 2",status:" not done"},
{name:"task 3",status:"done"},
]);
//togle status function 
const toggleStatus =(index)=>{
//create a new array with updated task status
const updatedTasks =task.map((task,i)=>{
if(i === index){
return{
...task,
status: task.status === "done" ? "not done": "done"};
}
return task;
});
//update state
settasks(updatedTasks);
};
return(
<div>
<h2>Employee task list</h2>
<ul>{task.map((task,index)=>(
<li key={index}>
<strong>{task.name}</strong> -
<em>{task.status}</em>
<button
onClick={()=>toggleStatus(index)}
style={{marginLeft:'10px'}}>toggleStatus</button>
</li>
))}
</ul>
</div>
)
}
export default Contact;