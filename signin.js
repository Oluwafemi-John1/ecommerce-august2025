const allUsers = JSON.parse(localStorage.getItem('users'))

const signIn = () => {
    myBtn.textContent = '..loading'
    if (email.value.trim() == '' || password.value.trim() == '') {
        alert('empty input(s)')
        myBtn.textContent = 'Sign In'
    } else {
        const foundUser = allUsers.find(user => user.mail === email.value && user.pass === password.value)
        // console.log(foundUser);
        if (foundUser) {
            localStorage.signedInUser = JSON.stringify(foundUser)
            setTimeout(() => {
                window.location.href = 'dashboard.html'
            }, 2000)
        } else {
            alert('invalid credentials entered')
            myBtn.textContent = 'Sign In'
        }
    }
}