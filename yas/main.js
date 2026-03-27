let nameInput = document.getElementById("nameInput")


const form = document.getElementById("form")
const displayMessage = document.getElementById("displayMessage")
const baymass = document.getElementById("baymass")

const chengImg = document.getElementById("chengImg")

form.addEventListener("submit", (e)=>{
    e.preventDefault()
if (nameInput.value === "ريتا") {
    displayMessage.textContent = "احلي ريتا كده كده😇"
    baymass.textContent = "منوره موقعي يعسللل👀"
    chengImg.src = "WhatsApp Image 2026-01-10 at 1.33.51 AM.jpeg"
}else{
    setTimeout( () =>{

        displayMessage.textContent = "انت مش ريتا اطلع بره😠"
    }, 500)
    setTimeout(() =>{

        baymass.textContent = "مش قولتك اطلع برهه؟!!!!😡"
    }, 2000)
                chengImg.src = "WhatsApp Image 2026-01-10 at 1.44.46 AM.jpeg"
}


})