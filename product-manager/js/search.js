import {renderTable} from "./ui.js";

export function initSearch(products){

const input=document.getElementById("search-input");

input.addEventListener("input",()=>{

const value=input.value.toLowerCase();

const filtered=products.filter(p=>

p.title.toLowerCase().includes(value)

);

renderTable(filtered);

});

}