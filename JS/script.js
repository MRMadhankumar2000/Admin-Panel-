const form = document.querySelector('form')
const user = document.querySelector('#user')
const pwd = document.querySelector('#pwd')


form.addEventListener('submit', (e) => {
    e.preventDefault()
    newUser()
})


function newUser() {
    if (user.value.trim() === "" || pwd.value.trim() === "") {
        setError(user, "user Name and Password is Required!")
    } else {
        setSuccess(user)
    }

    const userData = JSON.parse(localStorage.getItem('users')) || []

    const validData = userData.find(u => u.name === user.value.trim() && u.password === pwd.value.trim())

    if (validData) {
        if (validData.role === "admin") {
            window.location.href = "admin.html"
        } else {
            window.location.href = "user.html"
        }
    } else {
        setError(user, "Invalid User Name or Password!")
    }

}


function setError(input, message) {
    const errorMsg = document.querySelector('.error-msg')
    errorMsg.innerHTML = message
    errorMsg.classList.add('error')
}

function setSuccess() {
    const errorMsg = document.querySelector('.error-msg')
    errorMsg.innerHTML = ""
    errorMsg.classList.remove('error')
}