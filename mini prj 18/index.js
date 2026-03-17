let products = []
let idCounter = 1
let editId = null

function saveData(){
localStorage.setItem("products_data",
JSON.stringify({products,idCounter}))
}

function loadData(){
let data = localStorage.getItem("products_data")

if(data){
let parsed = JSON.parse(data)
products = parsed.products
idCounter = parsed.idCounter
}

render()
}

function render(){

let table = document.getElementById("productTable")
table.innerHTML=""

let search = document.getElementById("search").value.toLowerCase()
let filter = document.getElementById("filter").value

let filtered = products.filter(p=>{

let matchSearch =
p.name.toLowerCase().includes(search) ||
(p.description || "").toLowerCase().includes(search)

let matchFilter =
filter==="all" || p.category===filter

return matchSearch && matchFilter

})

filtered.forEach(p=>{

let row = document.createElement("tr")

row.innerHTML=`

<td>${p.id}</td>
<td>${p.name}</td>
<td>${p.category}</td>
<td class="price">${p.price.toLocaleString()} VNĐ</td>
<td class="${p.quantity<10?'lowStock':''}">
${p.quantity}
</td>
<td>${p.description || ""}</td>

<td>
<button class="editBtn" onclick="editProduct(${p.id})">Sửa</button>
<button class="deleteBtn" onclick="deleteProduct(${p.id})">Xóa</button>
</td>

`

table.appendChild(row)

})

updateStats()

}

function updateStats(){

let totalProducts = products.length

let totalQuantity = products.reduce((sum,p)=>sum+p.quantity,0)

let totalValue = products.reduce((sum,p)=>sum+p.price*p.quantity,0)

document.getElementById("totalProducts").innerText = totalProducts
document.getElementById("totalQuantity").innerText = totalQuantity
document.getElementById("totalValue").innerText =
totalValue.toLocaleString()+" VNĐ"

}

document.getElementById("productForm")
.addEventListener("submit",function(e){

e.preventDefault()

let name = document.getElementById("name").value.trim()
let category = document.getElementById("category").value
let price = Number(document.getElementById("price").value)
let quantity = Number(document.getElementById("quantity").value)
let description = document.getElementById("description").value.trim()

if(!name || !category){
alert("Vui lòng nhập đầy đủ thông tin")
return
}

if(price<0 || quantity<0){
alert("Giá và số lượng phải >= 0")
return
}

if(editId){

let product = products.find(p=>p.id===editId)

product.name=name
product.category=category
product.price=price
product.quantity=quantity
product.description=description
product.updatedAt=new Date().toISOString()

editId=null

}else{

let newProduct={
id:idCounter++,
name,
category,
price,
quantity,
description,
createdAt:new Date().toISOString(),
updatedAt:new Date().toISOString()
}

products.push(newProduct)

}

saveData()
render()
this.reset()

})

function editProduct(id){

let p = products.find(p=>p.id===id)

document.getElementById("name").value=p.name
document.getElementById("category").value=p.category
document.getElementById("price").value=p.price
document.getElementById("quantity").value=p.quantity
document.getElementById("description").value=p.description

editId=id

window.scrollTo(0,0)

}

function cancelEdit(){

editId=null
document.getElementById("productForm").reset()

}

function deleteProduct(id){

let p = products.find(p=>p.id===id)

if(confirm("Xóa sản phẩm "+p.name+" ?")){

products = products.filter(p=>p.id!==id)

saveData()
render()

}

}

function deleteAll(){

if(confirm("Xóa toàn bộ sản phẩm?")){

products=[]
idCounter=1

saveData()
render()

}

}

document.getElementById("search")
.addEventListener("input",render)

document.getElementById("filter")
.addEventListener("change",render)

loadData()