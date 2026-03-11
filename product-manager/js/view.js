import {getSingleProduct} from "./api.js";
import {openModal} from "./ui.js";

export async function openViewModal(id){

openModal("view-modal-overlay");

const product=await getSingleProduct(id);

document.getElementById("view-modal-body").innerHTML=`

<h3>${product.title}</h3>

<p>${product.description}</p>

<p>Price: $${product.price}</p>

<p>Category: ${product.category}</p>

<p>Brand: ${product.brand ?? "-"}</p>

`;

}