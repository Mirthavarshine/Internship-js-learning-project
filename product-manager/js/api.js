const BASE_URL="https://dummyjson.com/products";

export async function getAllProducts(){

const res=await fetch(`${BASE_URL}?limit=100`);
const data=await res.json();

return data.products;

}

export async function getSingleProduct(id){

const res=await fetch(`${BASE_URL}/${id}`);
return await res.json();

}

export async function addProduct(product){

const res=await fetch(`${BASE_URL}/add`,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(product)

});

return await res.json();

}

export async function updateProduct(id,product){

const res=await fetch(`${BASE_URL}/${id}`,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(product)

});

return await res.json();

}

export async function deleteProduct(id){

const res=await fetch(`${BASE_URL}/${id}`,{
method:"DELETE"
});

return await res.json();

}