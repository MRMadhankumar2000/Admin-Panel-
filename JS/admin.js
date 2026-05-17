const logout = document.querySelector('.btn-logout');
const addProductBtn = document.querySelector('.product-add');
const addProdctSlide = document.querySelector('.slider-content');
const editProdcut = document.querySelector('.edit-content');
const editClose = document.querySelector('.edit-close');
const tabelBody = document.querySelector('tbody');
const totalProduct = document.querySelector('.total-product p')


// Add produt Dom Structure
const productName = document.querySelector('#productname')
const price = document.querySelector('#price')
const img = document.querySelector('#img-link')
const descripation = document.querySelector('.product-content textarea')
const cancleBtn = document.querySelector('.cancel-btn')
const saveBtn = document.querySelector('.save-btn')


// Edit Prduct Dom Structure
const editProductName = document.querySelector('#productname-edit')
const editPrice = document.querySelector('#price-edit')
const editImg = document.querySelector('#img-link-edit')
const editDescripation = document.querySelector('.product-descripation-edit textarea')
const editCancleBtn = document.querySelector('.edit-cancelBtn')
const editSaveBtn = document.querySelector('.edit-saveBtn')

let rowBeingEdited = null


// LocalStorage
let products = JSON.parse(localStorage.getItem('myProducts')) || []


// Update Total Prodct Count
function updateCount() {
    const trLength = tabelBody.querySelectorAll('tr').length
    totalProduct.innerText = `Total Product : ${trLength}`

    localStorage.setItem('myProducts', JSON.stringify(products))
}


// Logout
logout.addEventListener('click', () => {
    window.location.href = "index.html"
})


// Add Product slider
addProductBtn.addEventListener('click', () => {
    addProdctSlide.classList.add('active')
})

// Add Product Close function 
function closeAndReset() {
    addProdctSlide.classList.remove('active')
    productName.value = ""
    price.value = ""
    img.value = ""
    descripation.value = ""
}


// Add Product Cancle and save Event
cancleBtn.addEventListener('click', closeAndReset)
addProdctSlide.addEventListener('click', (e) => {
    if (e.target === addProdctSlide) {
        closeAndReset()
    }
})


// Edit Product close 
function editCloseSlider() {
    editProdcut.classList.remove('editActive')
    editProductName.value = ""
    editPrice.value = ""
    editImg.value = ""
    editDescripation.value = ""
    rowBeingEdited = null
}

editCancleBtn.addEventListener('click', editCloseSlider)
editProdcut.addEventListener('click', (e) => {
    if (e.target === editProdcut) {
        editCloseSlider()
    }
})


// function to handle local LocalStorage
function renderProdcuts() {
    tabelBody.innerHTML = "";

    products.forEach((product, index) => {
        const newRow = document.createElement('tr')
        newRow.setAttribute('data-index', index)

        newRow.innerHTML = `
                    <td><img src="${product.img}" alt="product-img"></td>
                        <td>${product.name}</td>
                        <td>${product.price}</td>
                        <td>${product.descripation}</td>
                        <td class="action">
                        <div class="btn-edit">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </div>
                        <div class="btn-delete">
                            <i class="fa-solid fa-trash"></i>
                        </div>
                    </td>
    `
        tabelBody.appendChild(newRow)
    })
    updateCount()
}


// Add Prodcut Fucntion 
saveBtn.addEventListener("click", () => {
    const newProductName = productName.value.trim();
    const newPrice = price.value.trim()
    const newImg = img.value.trim()
    const newDescripation = descripation.value.trim()

    if (newProductName === "" || newPrice === "" || newImg === "" || newDescripation === "") {
        alert("Please fill the field before you save!")
        return
    }

    const newObj = {
        name : newProductName,
        price : newPrice,
        img : newImg, 
        descripation : newDescripation
    }
    products.push(newObj)

    renderProdcuts()
    closeAndReset()
})


// Edit Btn Data
editSaveBtn.addEventListener('click', () => {
    const editNameValue = editProductName.value.trim()
    const editPriceValue = editPrice.value.trim()
    const editImgValue = editImg.value.trim()
    const editDescripationValue = editDescripation.value.trim()

    if (editNameValue === "" || editPriceValue === "" || editImgValue === "" || editDescripationValue === "") {
        alert('Please fill the field before you save!')
        return

    }

    if (rowBeingEdited) {
        const tragetIndex = rowBeingEdited.getAttribute('data-index')

        products[tragetIndex] = {
            name: editNameValue,
            price: editPriceValue,
            img: editImgValue,
            descripation: editDescripationValue,
        }
        renderProdcuts()
    }

    editCloseSlider()
})



// Delete Product Event
tabelBody.addEventListener('click', (e) => {

    const deleteBtn = e.target.closest('.btn-delete')

    if (deleteBtn) {
        const confirmDelete = confirm('Are you sure to Delete the Product from your List')

        if (confirmDelete) {
            const tableRow = deleteBtn.closest('tr')
            const tragetIndex = tableRow.getAttribute('data-index')

            products.splice(tragetIndex, 1)

            renderProdcuts()
        }
        return;
    }


    // Edit Product
    const btnEdit = e.target.closest('.btn-edit');
    if (btnEdit) {
        const row = btnEdit.closest('tr')
        rowBeingEdited = row

        const tragetIndex = row.getAttribute('data-index')
        const currentProduct = products[tragetIndex]

        editProductName.value = currentProduct.name
        editPrice.value = currentProduct.price
        editImg.value = currentProduct.img
        editDescripation.value = currentProduct.descripation


        editProdcut.classList.add('editActive')
        return;
    }
})

renderProdcuts()