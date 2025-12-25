var productName = document.getElementById("productName");
var productPrice = document.getElementById("productPrice");
var productType = document.getElementById("productType");
var productDesc = document.getElementById("productDesc");
var addProduct=document.getElementById("addProduct");
var updateProduct = document.getElementById("updateProduct");
var searchProduct = document.getElementById("searchProduct");
var tableBody = document.getElementById("tableBody");
var alertsuccess=document.getElementById("success");
var productList=[];
var editIndex=null;
productList = JSON.parse(localStorage.getItem('products'))
if (!productList ) {
productList = []
}
display()
function addproduct(){
    if(!validation())
        return;
    var product ={
        name: productName.value,
        price: productPrice.value,
        type: productType.value,
        Desc: productDesc.value,
    }
productList.push(product);
localStorage.setItem('products',JSON.stringify(productList))
success.classList.remove('d-none');
setTimeout(function(){
    success.classList.add('d-none');
},4000);
confetti({
  particleCount: 300,
  spread: 180,       
  origin: { y: 0.6 }
});

display()
clear()
}
function display(productArray=productList) {
    var BlackBox = '';
    for (var i = 0; i < productArray.length;i++){
        BlackBox += `
         <tr>
        <td>${i + 1}</td>
        <td>${productList[i].name}</td>
        <td>${productList[i].price}</td>
        <td>${productList[i].type}</td>
        <td>${productList[i].Desc}</td>
          <td> 
        <button class="btn btn-outline-warning px-4 " onclick="Edit(${i})">edit</button>
        <button class="btn btn-outline-danger px-3" onclick="Delete(${i})">delete</button>
          </td>
    </tr>
        `;
    }
    tableBody.innerHTML=BlackBox
    var addProduct =document.getElementById("addProduct");
addProduct.addEventListener("mouseenter", function(){
    addProduct.style.backgroundColor="rgba(141, 92, 187, 1)";
});
addProduct.addEventListener("mouseleave",function(){
    addProduct.style.backgroundColor="transparent";
});

}
function clear(){
    productName.value="";
    productType.value="";
    productPrice.value="";
    productDesc.value="";
     productName.classList.remove("is-valid", "is-invalid");
     productType.classList.remove("is-valid", "is-invalid");
     productPrice.classList.remove("is-valid", "is-invalid");
     productDesc.classList.remove("is-valid", "is-invalid");

}
function Delete(index){
    productList.splice(index,1);
    localStorage.setItem('products',JSON.stringify(productList))
    deleted.classList.remove('d-none');
    setTimeout(function(){
    deleted.classList.add('d-none');
},3000);

    display()
}
function Edit(index){
    productName.value=productList[index].name;
    productPrice.value=productList[index].price;
    productType.value=productList[index].type;
    productDesc.value=productList[index].Desc;
    console.log(productList[index]);
    
    editIndex=index;
    addProduct.classList.add('d-none')
    updateProduct.classList.remove('d-none');
    localStorage.setItem('products',JSON.stringify(productList))

}
function update(){
    if(!validation())
        return;
    productList[editIndex].name=productName.value;
    productList[editIndex].price=productPrice.value;
    productList[editIndex].type=productType.value;
    productList[editIndex].Desc=productDesc.value;
    updateProduct.classList.add('d-none') 
    addProduct.classList.remove('d-none')
    localStorage.setItem('products',JSON.stringify(productList))
    updated.classList.remove('d-none');
setTimeout(function(){
    updated.classList.add('d-none');
},3000);
 clear()
 display()
}


function search() {
    var term = ''
    var text=''
    var blackBox = '';
    for (var i = 0; i < productList.length; i++){
        text = productList[i].name.toLowerCase()
        text = productList[i].type.toLowerCase()
        text = productList[i].price.toLowerCase()
        term = searchProduct.value.toLowerCase()
        if (text.includes(term)) {
          blackBox += `
         <tr>
        <td>${i + 1}</td>
        <td>${productList[i].name}</td>
        <td>${productList[i].price}</td>
        <td>${productList[i].type}</td>
        <td>${productList[i].Desc}</td>
           <td> 
        <button class="btn btn-outline-warning px-4 " onclick="Edit(${i})">edit</button>
        <button class="btn btn-outline-danger px-3" onclick="Delete(${i})">delete</button>
          </td>
    </tr>
        `;
        }
    }
    tableBody.innerHTML=blackBox
}
 function validation(){
    var validationOfName =/^.{3,}$/;
    var validationOfPrice =/^([5-9]\d{3}|1\d{4}|20000)$/;
    var validationOfType =/^(Apple|Samsung|Huawei|Lenovo|Xiaomi)$/i;
    var validationOfDesc =/^.{3,500}$/s;

    var isvalid=true;
    if(!validationOfName.test(productName.value)){
        productName.classList.add("is-invalid")
        productName.classList.remove("is-valid")
        isvalid=false;
     } else{
            productName.classList.remove("is-invalid");
            productName.classList.add("is-valid");
        }
        if(!validationOfPrice.test(productPrice.value)){
            productPrice.classList.add("is-invalid");
            productPrice.classList.remove("is-valid");
            isvalid=false;
        }else{
            productPrice.classList.remove("is-invalid");   
            productPrice.classList.add("is-valid");
        }
        if(!validationOfType.test(productType.value)){
            productType.classList.add("is-invalid");
            productType.classList.remove("is-valid");
            isvalid=false;
            }else{
                productType.classList.remove("is-invalid");
                productType.classList.add("is-valid");
        }
        if(!validationOfDesc.test(productDesc.value)){
            productDesc.classList.add("is-invalid");
            productDesc.classList.remove("is-valid");
            isvalid=false;
        }else{
            productDesc.classList.remove("is-invalid");
            productDesc.classList.add("is-valid");
        }
        return isvalid;
 }