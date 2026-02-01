const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let firstPasswordEl = document.getElementById('first-pass-el')
let secondPasswordEl = document.getElementById('sec-pass-el')
let generatePasswordBtn = document.getElementById('gen-password')
let textInput = document.querySelector('.input')
let copiedEl = document.getElementById('copied-el')

//I want to generate a random password of length 16

function getStrongPassword(passLength) {
    let password = ''
    for (let i = 0; i <= passLength; i++) {
        password += getRandomChar(characters)
    }
    return password
}
//create a function to generate a random number
function getRandomChar(characters) {
    let randomIndex = Math.floor(Math.random() * characters.length)
    return characters[randomIndex]
}

generatePasswordBtn.addEventListener('click', function() {
    firstPasswordEl.textContent = getStrongPassword(16)
    secondPasswordEl.textContent = getStrongPassword(16)
})

firstPasswordEl.addEventListener('click', function() {
    console.log('clicked')
    copyToClipboard(firstPasswordEl.textContent)
    
     copiedEl.style.display = 'block';
    setTimeout(() => (copiedEl.style.display = 'none'), 1500);
})

secondPasswordEl.addEventListener('click', function() {
    copyToClipboard(secondPasswordEl.textContent)
    
     copiedEl.style.display = 'block';
    setTimeout(() => (copiedEl.style.display = 'none'), 1500);
    
})
function copyToClipboard(text) {
    const textarea = document.createElement('textarea')
    textarea.value = text
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
}






