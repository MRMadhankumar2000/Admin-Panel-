const form = document.querySelector('form')
const user = document.querySelector('#username')
const pwd = document.querySelector('#pwd')
const cpwd = document.querySelector('#cpwd')
const role = document.querySelector('.drop-menu')


// Form Submit
form.addEventListener("submit", (e) => {
    e.preventDefault()
    newUser();
})


function newUser() {

    let isValid = true

    // User Name
    if (user.value.trim() === "") {
        showError(user, 'User Name is Required!')
        isValid = false
    } else if(user.value.length < 6 || user.value.length > 16){
        showError(user, 'User Name must be 6-16')
        isValid = false
    }else {
        showSuccess(user)
    }

    // Password
    if (pwd.value.trim() === "") {
        showError(pwd, 'Password is Required!')
        isValid = false 
    } else if(pwd.value.length < 6 || pwd.value.length > 16){
        showError(pwd, 'Password must be 6-16')
        isValid = false
    }else {
        showSuccess(pwd)
    }

    // Confirm Password
    if (cpwd.value.trim() === "") {
        showError(cpwd, "Confirm Password is Required!")
        isValid = false
    } else if (cpwd.value.trim() !== pwd.value.trim()) {
        showError(cpwd, "Password not Match")
        isValid = false
    } else {
        showSuccess(cpwd)
    }

    if(isValid){
        saveData()
        form.reset()
    }
}


// Local Storage 

function saveData(){
    let objUser = {
        name : user.value.trim(),
        password : pwd.value.trim(),
        role : role.value
    }

    let userList = JSON.parse(localStorage.getItem('users')) || [];

    const isExist = userList.find(u => u.name === user.value.trim())
    if(isExist){
        alert('Account already exists!');
        return
    }

    userList.push(objUser);

    localStorage.setItem('users', JSON.stringify(userList));

    alert(`Account Created as ${objUser.role}!`);

    window.location.href = "index.html"
}






// Error Message
function showError(input, message) {
    const parentEl = input.parentElement;
    const errorMessage = parentEl.querySelector('.error-msg')
    errorMessage.innerHTML = message
    errorMessage.classList.add('error')
}

// Success Message
function showSuccess(input) {
    const parentEl = input.parentElement;
    const errorMessage = parentEl.querySelector('.error-msg')
    errorMessage.innerHTML = ""
    errorMessage.classList.remove('error')
}