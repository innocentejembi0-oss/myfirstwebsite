let user = document.getElementById("user")
let email = document.getElementById("email")
let message = document.getElementById("message")
let button = document.getElementById("button5")

button.addEventListener ("click", ()=>{
    const userName = user.value
    const Email = email.value
    const Message = message.value

    if (userName === '' & Email === '' & Message === ''){
        alert ('Thank you for reaching out, Your message is sent')
    }else {
        alert('Retry')
    }
})




let emailField = document.getElementById("emailfield")
let theButton = document.getElementById("button6")

theButton.addEventListener ("click", ()=>{
    const Email = emailfield.value

    if (Email === 'michael@gmail.com'){
        alert ('Subscribed')
    }else {
        alert('Retry')
    }
})


let menu = document.getElementById ("hamburger")
let cancel = document.getElementById ("cancel-menu")
let navLinks = document.getElementById ("navlinks")

menu.addEventListener("click", ()=> {

    navLinks.style.display = "block"
    menu.style.display = "none"
    cancel.style.display ="block"
})

cancel.addEventListener("click", ()=> {

    menu.style.display = "block"
    cancel.style.display ="none"
    navLinks.style.display = "none"
})