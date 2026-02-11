'use strict'

const buttons = document.querySelectorAll('.showModals')
const hidden = document.querySelector('.hidden')
const modals = document.querySelector('.modal')
const overlay = document.querySelector('.overlay')
const closing = document.querySelector('.closing')




 function openModal() {
    modals.classList.remove('hidden')
    overlay.classList.remove('hidden')
 }

 function closeModal() {
    modals.classList.add('hidden')
    overlay.classList.add('hidden')
 }

buttons.forEach(btn => {
    btn.addEventListener('click' , openModal)
})

closing.addEventListener('click' , closeModal)
overlay.addEventListener('click' , closeModal)

document.addEventListener('keydown' , function(e) {
    if(!modals.classList.contains('hidden')){
        if(e.key === 'Escape') {
            modals.classList.remove('hidden')
            overlay.classList.remove('hidden')
        }
    }
})
