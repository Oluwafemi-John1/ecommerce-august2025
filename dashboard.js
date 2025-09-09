const gottenUser = JSON.parse(localStorage.getItem('signedInUser'))
console.log(gottenUser);

if(gottenUser) {
    show.innerHTML = `
        <h2>Welcome ${gottenUser.firstName} ${gottenUser.lastName}</h2>
    `
} else {
    signOut()
}

function signOut() {
    localStorage.removeItem('signedInUser')
    setTimeout(()=>{
        window.location.href = 'signin.html'
    }, 1000)
}