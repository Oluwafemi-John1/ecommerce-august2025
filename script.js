const allUsers = JSON.parse(localStorage.getItem('users')) || []

const signUp = () => {
    myBtn.textContent = '..loading'
    if (firstname.value.trim() == '' || lastname.value.trim() == '' || email.value.trim() == '' || password.value.trim() == '') {
        alert('empty input(s)')
        myBtn.textContent = 'Sign Up'
    } else {
        const firstName = document.getElementById('firstname').value.trim()
        const lastName = document.getElementById('lastname').value.trim()
        const mail = document.getElementById('email').value.trim()
        const pass = document.getElementById('password').value.trim()

        const userObj = { firstName, lastName, mail, pass }
        const foundUser = allUsers.find(user => user.mail === email.value)
        console.log(foundUser);
        if (foundUser == undefined) {
            allUsers.push(userObj)
            localStorage.users = JSON.stringify(allUsers)
            setTimeout(()=>{
                window.location.href = 'signin.html'
            }, 2000)

            // document.getElementById('firstname').value = ""
            // document.getElementById('lastname').value = ""
            // document.getElementById('email').value = ""
            // document.getElementById('password').value = ""
        } else {
            alert('user already exists')
        }
    }
}