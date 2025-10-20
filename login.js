var email=document.getElementById('email')
var password=document.getElementById('password')

function login_form(){
console.log(email)
console.log(password)
if(email.value!==' && password.value!=='){
    window.location.href='./home.html'

}else{
        // alert('welcome')
        alert('enter email and password')
    }
}

