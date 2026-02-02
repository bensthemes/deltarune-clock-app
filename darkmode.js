let isActive = localStorage.getItem('darkmode')
const themeSwitch = document.getElementById('theme-switch');
let currentTheme = document.body.classList;

function toggleTheme() {
    if(currentTheme == 'dark') {
        document.body.classList.remove('dark'); 
        localStorage.setItem('darkmode', 'false');
    } else {
        document.body.classList.add('dark');
        localStorage.setItem('darkmode', 'true');
    }
}

themeSwitch.addEventListener('click', toggleTheme);

document.addEventListener('DOMContentLoaded', () => {
    if(isActive === 'false') document.body.classList.remove('dark');
})