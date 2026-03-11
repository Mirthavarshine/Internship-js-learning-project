import {openEditModal,openDeleteModal,openViewModal} from "./app.js";

export function renderTable(products){

const tbody=document.getElementById("table-body");

tbody.innerHTML="";

document.getElementById("total-count").textContent=products.length;

products.forEach((product,index)=>{

const tr=document.createElement("tr");

tr.innerHTML=`

<td>${index+1}</td>

<td>${product.title}</td>

<td>$${product.price}</td>

<td>${product.category}</td>

<td>${product.brand ?? "-"}</td>

<td>

<button class="view" data-id="${product.id}">View</button>

<button class="edit" data-id="${product.id}">Edit</button>

<button class="delete" data-id="${product.id}" data-title="${product.title}">Delete</button>

</td>

`;

tbody.appendChild(tr);

});

attachListeners();

}

function attachListeners(){

document.querySelectorAll(".view").forEach(btn=>{

btn.addEventListener("click",()=>{

openViewModal(btn.dataset.id);

});

});

document.querySelectorAll(".edit").forEach(btn=>{

btn.addEventListener("click",()=>{

openEditModal(btn.dataset.id);

});

});

document.querySelectorAll(".delete").forEach(btn=>{

btn.addEventListener("click",()=>{

openDeleteModal(btn.dataset.id,btn.dataset.title);

});

});

}

export function openModal(id){

document.getElementById(id).style.display="flex";

}

export function closeModal(id){

document.getElementById(id).style.display="none";

}

window.closeModal=closeModal;