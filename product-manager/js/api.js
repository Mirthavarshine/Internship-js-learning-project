// All api call 

const API_URL = "https ://dummyjson.com/products";

//Get all product 

export async function getProduct(){
  const res = await fetch(API_URL);
  if (! res.ok){
    throw new Error ("Failed to fetch products");
  }
  const data = await res.json();
  return data.products;
}

// Get single product 

export async function getProduct(id){
const res = await fetch('$ {API_URL}/ ${id}');
if (! res.ok){
  throw new Error ("Failed to fetch product");
}
return await res.json();
}

// Add product 
export async function assProduct(Product){
  const res = await fetch ('${API_URL}/add',{
    method :"Post",
    headers: {
      "Content-Type": "application/json"
    },
    body: Json.Stringify(product)
    });
    if(!res.ok){
      throw new Error("Failed to add product");
    }
     return await res.json();
}


/* UPDATE PRODUCT */
export async function updateProduct(id, product) {

  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(product)
  });

  if (!res.ok) {
    throw new Error("Failed to update product");
  }

  return await res.json();
}


/* DELETE PRODUCT */
export async function deleteProduct(id) {

  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  if (!res.ok) {
    throw new Error("Failed to delete product");
  }

  return await res.json();
}
 