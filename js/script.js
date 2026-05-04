function showHome(){
document.getElementById('home').style.display='block'
document.getElementById('login').style.display='none'
document.getElementById('signup').style.display='none'
}

function showLogin(){
document.getElementById('home').style.display='none'
document.getElementById('login').style.display='flex'
document.getElementById('signup').style.display='none'
}

function showSignup(){
document.getElementById('home').style.display='none'
document.getElementById('login').style.display='none'
document.getElementById('signup').style.display='flex'
}

function signup(){
fetch('/signup',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({
name:document.getElementById('name').value,
email:document.getElementById('email').value,
password:document.getElementById('password').value
})
})
.then(res=>res.json())
.then(data=>alert(data.message));
}

function login(){
fetch('/login',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({
email:document.getElementById('lemail').value,
password:document.getElementById('lpassword').value
})
})
.then(res=>res.json())
.then(data=>{
alert(data.message);
if(data.user){
localStorage.setItem('userId', data.user.id);
}
});
}