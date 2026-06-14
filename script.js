const jobs = [
{
title:"Frontend Developer",
company:"Google",
salary:"₹8 LPA"
},
{
title:"Backend Developer",
company:"Microsoft",
salary:"₹10 LPA"
},
{
title:"Full Stack Developer",
company:"Amazon",
salary:"₹12 LPA"
},
{
title:"Data Analyst",
company:"Infosys",
salary:"₹6 LPA"
},
{
title:"UI/UX Designer",
company:"Adobe",
salary:"₹7 LPA"
},
{
title:"Software Engineer",
company:"TCS",
salary:"₹5 LPA"
},
{
title:"React Developer",
company:"Meta",
salary:"₹11 LPA"
},
{
title:"Python Developer",
company:"IBM",
salary:"₹9 LPA"
}
];

let applied =
JSON.parse(localStorage.getItem("appliedJobs")) || [];

function renderJobs(data){

document.getElementById("jobs").innerHTML =
data.map((job,index)=>`

<div class="card">

<h3>${job.title}</h3>

<p>🏢 ${job.company}</p>

<p>💰 ${job.salary}</p>

<p>⭐ Premium Opportunity</p>

<button onclick="applyJob(${index})">

Apply Now

</button>

</div>

`).join("");

}

function applyJob(index){

applied.push(jobs[index]);

localStorage.setItem(
"appliedJobs",
JSON.stringify(applied)
);

updateApplied();

showToast("✅ Application Submitted");

}

function updateApplied(){

document.getElementById("count").innerText =
applied.length;

document.getElementById("appliedJobs").innerHTML =
applied.map(job=>`

<div class="item">

<span>${job.title}</span>

<span>${job.company}</span>

</div>

`).join("");

}

function showToast(message){

const toast =
document.createElement("div");

toast.className = "toast";

toast.innerText = message;

document.body.appendChild(toast);

setTimeout(()=>{
toast.remove();
},2000);

}

function toggleTheme(){

document.body.classList.toggle("dark");

}

document
.getElementById("search")
.addEventListener("input",(e)=>{

const value =
e.target.value.toLowerCase();

const filtered =
jobs.filter(job=>

job.title.toLowerCase().includes(value) ||

job.company.toLowerCase().includes(value)

);

renderJobs(filtered);

});

renderJobs(jobs);

updateApplied();