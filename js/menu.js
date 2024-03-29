const hamburgerBtn = document.querySelector('.hamburger-menu > svg');
const mobileMenu = document.querySelector('.mobile_menu')
hamburgerBtn.addEventListener('click', () => {
    if (mobileMenu.style.display == "none") {
        mobileMenu.style.display = "flex"
        document.body.style.padding = "0"
        document.body.style.overflowY = "hidden"

    }
    else {
        mobileMenu.style.display = "none"
        document.body.style.padding = "0 8px"
        document.body.style.overflowY = "scroll"
    }
})