import {addProduct,updateProduct,deleteProduct,getSingleProduct} from "./api.js";
import {products} from "./app.js";
import {renderTable,openModal,closeModal} from "./ui.js";

let editId=null;
let deleteId=null;

export function openAddModal(){

openModal("add-modal-overlay");

}

export async function handleAddProduct(){

const product={

title:document.getElementById("add-title").value,
description:document.getElementById("add-desc").value,
price:Number(document.getElementById("add-price").value),
category:document.getElementById("add-category").value

};

const newProduct=await addProduct(product);

products.unshift(newProduct);

renderTable(products);

closeModal("add-modal-overlay");

}

export async function openEditModal(id){

editId=id;

openModal("edit-modal-overlay");

const product=await getSingleProduct(id);

document.getElementById("edit-title").value=product.title;
document.getElementById("edit-desc").value=product.description;
document.getElementById("edit-price").value=product.price;
document.getElementById("edit-category").value=product.category;

}

export async function handleUpdateProduct(){

const product={

title:document.getElementById("edit-title").value,
description:document.getElementById("edit-desc").value,
price:Number(document.getElementById("edit-price").value),
category:document.getElementById("edit-category").value

};

const updated=await updateProduct(editId,product);

const index=products.findIndex(p=>p.id==editId);

products[index]={...products[index],...updated};

renderTable(products);

closeModal("edit-modal-overlay");

}

export function openDeleteModal(id,title){

deleteId=id;

document.getElementById("delete-product-name").textContent=title;

openModal("delete-modal-overlay");

}

export async function handleDeleteProduct(){

await deleteProduct(deleteId);

const index=products.findIndex(p=>p.id==deleteId);

products.splice(index,1);

renderTable(products);

closeModal("delete-modal-overlay");

}