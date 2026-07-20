import fs from "fs" ;
// step 01 create inventory.json
function createNote(){
  const product = { id: 1,
name: "Logitech G102",
  category: "Mouse",
  price: 1800,
  stock: 25,
  sold: 5} ;

  fs.writeFile('inventory.json' , JSON.stringify(product ,null,2),"utf-8",(err) =>{
    if(err){console.log("Create note faild",err);return ;};
    console.log("Create Note Sucessfull")
  })
};
// createNote();
// step 2 read inventory
function readInventoryNote(){
  fs.readFile("inventory.json", "utf-8",(err,data) =>{
    if(err){console.log("Read Note faild",err);return ;};
    const note = JSON.parse(data);
    console.log(note)
    console.log("Read Note Sucessfull")
  })
};
// readInventoryNote();

// step 3 add new product 
const product2= {
  id: 2,
  name: "Rapoo NK2600",
  category: "Keyboard",
  price: 2700,
  stock: 35,
  sold: 10
};
const product3 =  {
  id: 3,
  name: "PC Power PCGM22 ",
  category: "Monitor",
  price: 18000,
  stock: 15,
  sold: 14
};
const product4= {
  id: 4,
  name: "Lenovo D20-30",
  category: "Monitor",
  price: 1600,
  stock: 0,
  sold: 20
}
function addProductNote(){
  fs.readFile("inventory.json" ,"utf-8",(err,data) =>{
    if(err){console.log("Add note faild",err);return ;};
    const notes = JSON.parse(data);
    notes.push(product2,product3,product4)
    fs.writeFile("inventory.json",JSON.stringify(notes,null,2),"utf-8",(err,data)=>{
      if(err){console.log("Add all product faild",err);return};
      console.log("Finaly new note add sucessfully")
    })
  })
};
// addProductNote();

// step 4 show all inventory 

function showAllNote(){
  fs.readFile("inventory.json","utf-8",(err,data)=>{
    if(err){console.log("Show note faild",err);return ;};
    const product = JSON.parse(data);
    for(let x of product){
      console.log("Id : " , x.id);
        console.log("Name : " , x.name);
        console.log("Category : " , x.category);
        console.log("Price : " , x.price);
        console.log("Stock : " , x.stock);
        console.log("Sold : " , x.sold);
        console.log("-----new product -----")
    }
  })
};
// showAllNote();

// step 5 find  product by id 

function findtNoteProduct(id){
  fs.readFile("inventory.json","utf-8",(err,data)=>{
    if(err){console.log("find product faild",err);return ;}
    const notes = JSON.parse(data);
const result = notes.find(user =>{return user.id === id});
if(!result){console.log("Product Not Found");return}
else{
  console.log("Id :", result.id);
        console.log("Name :", result.name);
        console.log("Category : " ,result.category);
        console.log("Price :" , result.price);
        console.log("Stock :" ,result.stock);
        console.log("Sold :", result.sold);
};
console.log("Find product by id sucessfull")
  })
};
// findtNoteProduct(4);

// step 6 delet product by id 
function deletNoteByID(id){
  fs.readFile("inventory.json","utf-8",(err,data) =>{
    if(err){console.log("Delet unseccfull",err );return }
    const deletNote = JSON.parse(data);
    const finalResult = deletNote.filter(user => {return user.id !== id});
if(finalResult.length == deletNote.length){console.log("Product not Found");return};
fs.writeFile("inventory.json",JSON.stringify(finalResult,null,2),"utf-8",(err)=>{
  if(err){console.log("Delet Note faild",err);return ;}
  console.log("Delet Note Sucessfull")
})
  })
};
// deletNoteByID(2)

// step 7  count total product
 function totalCountNote(){
  fs.readFile("inventory.json","utf-8",(err,data)=>{
    if(err){console.log("Count faild",err);return }
    const total = JSON.parse(data);
    console.log("Inventort Total Length : " , total.length);
    console.log("Successfully length count")
  })
 };
//  totalCountNote();

// step 8 update product
function updateNote(id,newName,newCategory,newPrice){
fs.readFile("inventory.json","utf-8",(err,data) =>{
  if(err){console.log("Update note faild",err);return }
  const note = JSON.parse(data);
  const update = note.find(user=> {return user.id === id});
  if(!update){console.log("Note not found");return}
  update.id = id ;
  update.name = newName;
  update.category = newCategory;
  update.price = newPrice;
  fs.writeFile("inventory.json",JSON.stringify(note,null,2),"utf-8",(err)=>{
    if(err){console.log("Update note again faild",err);return}
    console.log("Update data Sucessfull")
  })
})
}
// updateNote(4,"Headphone","Sound System",2400);

// step 9 serach product by category 

function searchByCategory(category){
  fs.readFile("inventory.json","utf-8",(err,data) =>{
    if(err){console.log("search faild",err);return}
    const notes = JSON.parse(data);
    const filter = notes.filter(user =>{return user.category == category});
    if(filter.length == 0 ){console.log("Category not found",err);return};
    for(let x of filter){
      console.log("Id : " , x.id);
        console.log("Name : " , x.name);
        console.log("Category : " , x.category);
        console.log("Price : " , x.price);
        console.log("Stock : " , x.stock);
        console.log("Sold : " , x.sold);
    };
    console.log("Category Search sucessfull")
  })
};
// searchByCategory("Monitor");

// step 10 sort  product by price  high to low
function sortNoteByPrice(){
  fs.readFile("inventory.json","utf-8",(err,data) =>{
    if(err){console.log("Sort faild",err);return }
    const notes = JSON.parse(data);
    const sortHighProduct = notes.sort((a,b) =>(b.price - a.price));
    console.log(sortHighProduct)
  })
};
// sortNoteByPrice();

// step 11 find expensive Product 
function findExpensiveNote(){
  fs.readFile("inventory.json","utf-8",(err,data) =>{
    if(err){console.log("find product faild",err);return}
    const find = JSON.parse(data);
    const findExp = find.reduce((highst,currentProduct) =>{
      return highst.price > currentProduct.price ? highst : currentProduct
    },0);
    console.log(findExp)
  })
};
// findExpensiveNote();

// step 12  outof Stock product 

function outOfStockNote(){
  fs.readFile("inventory.json","utf-8",(err,data) =>{
    if(err){console.log("faild out of stock",err);return}
    const notes = JSON.parse(data);
    const outOfStock = notes.filter(user => user.stock == 0);
    console.log(outOfStock)
  })
};
// outOfStockNote();

// step 13 sell product
 function sellProductNote(){
  fs.readFile("inventory.json","utf-8",(err,data) =>{
    if(err){console.log("sell Product faild",err);return };
    const notes = JSON.parse(data);
    const sellProduct = notes.filter(user =>{return user.sold > 0});
    console.log(sellProduct)
  })
 };
//  sellProductNote();

// step 14  restock product 
function restockNote(id,quantity){
  fs.readFile("inventory.json","utf-8",(err,data) =>{
    if(err){console.log("restoke faild",err);return}
    const notes = JSON.parse(data);
    const  product = notes.find(item => item.id == id);
    if(!product){console.log("Product not found",err);return}

    if(typeof quantity !== "number"){console.log("Quantity must be a number");return}
    if(quantity <= 0){console.log("Quantity must grater then 0 ");return};
    product.stock +=quantity ;
    fs.writeFile("inventory.json",JSON.stringify(notes,null,2),"utf-8",(err)=>{
if(err){console.log("write error",err); return};
console.log("Product restock sucess");
console.log(product)
    })
  })
};
// restockNote( 1 , 60);

// step 15  show low stock products 
function lowStockNote(){
  fs.readFile("inventory.json","utf-8",(err,data) =>{
    if(err){console.log("Read error",err);return}
    const notes = JSON.parse(data);
    const lowStock = notes.filter(item => item.stock <=5 );
    console.log(lowStock)
  })
}
// lowStockNote();

// step 16  Inventory statistics

function inventoryStatistics(){
  fs.readFile("inventory.json","utf-8",(err,data) =>{
    if(err){console.log("read error",err);return}
    const notes = JSON.parse(data);
    console.log("Total Products :", notes.length);
    const outOfStock = notes.filter(item => {return item.stock == 0});
    console.log("Out Of Stock Product : ",outOfStock);
    const mostExp = notes.reduce( (highP , currntP) =>{
      return highP.price > currntP.price ? highP : currntP
    },0);
    console.log("Most Expensive Product : ",mostExp);
    const totalStok = notes.reduce((a,b) =>{
      return a + b.stock
    },0);
console.log("Total Stock Product : " , totalStok);
const totalValue = notes.reduce((acc,current) =>{
  return  acc + (current.price * current.stock)
},0);
console.log("Total Product Value :" ,totalValue )
})
};
// inventoryStatistics();