import {getAllProducts} from "./api.js";
import {renderTable} from "./ui.js";
import {initSearch} from "./search.js";
import {openAddModal,handleAddProduct,openEditModal,handleUpdateProduct,openDeleteModal,handleDeleteProduct} from "./crud.js";
import {openViewModal} from "./view.js";

export let products=[];

async function init(){

products=await getAllProducts();

renderTable(products);

initSearch(products);

}

document.getElementById("open-add-btn").addEventListener("click",openAddModal);

document.getElementById("save-add-btn").addEventListener("click",handleAddProduct);

document.getElementById("save-edit-btn").addEventListener("click",handleUpdateProduct);

document.getElementById("confirm-delete-btn").addEventListener("click",handleDeleteProduct);

document.addEventListener("DOMContentLoaded",init);

export {openEditModal,openDeleteModal,openViewModal};