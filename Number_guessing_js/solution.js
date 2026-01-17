let randomnumber = parseInt((Math.random()*100)+1)
console.log(randomnumber)
const submit = document.querySelector('#subt')
const userInput = document.querySelector('#guessField')
const guessSlot = document.querySelector('.guesses')
const lastResult = document.querySelector('.lastResult')
const loworhigh = document.querySelector('.lowOrHigh')
const startover = document.querySelector('.resultParas')

const p = document.createElement('p')

let prevguess = []
let numguess = 0
let playgame = true
if(playgame){
  submit.addEventListener('click', (e)=>{
    e.preventDefault()
    const guess = parseInt(userInput.value)
    validateguess(guess)
  })
}

function validateguess(guess){
  if(isNaN(guess)){
    alert('please enter a valid number')
    userInput.value = ''
  }else if(guess<1){
    alert('please enter a number more than 1')
    userInput.value = ''
  }else if(guess>100){
    alert('please enter a number less than 100')
    userInput.value = ''
  }else{
    prevguess.push(guess)
    if(numguess>=10){
      cleanupguess(guess)
      displaymessage(`Game over. Random number was ${randomnumber}`)
      endgame()
    }else{
      cleanupguess(guess)
      checkguess(guess)
    }
  }
}
function checkguess(guess){
  if(guess == randomnumber){
    displaymessage('Hurrah! you gussed it right')
    endgame()
  }else if(guess < randomnumber){
    displaymessage('Number is too low')
  }else{
    displaymessage('Number is too high')
  }
}
function cleanupguess(guess){
  userInput.value = ''
  guessSlot.innerHTML = `${prevguess} , `
  numguess ++;
  lastResult.textContent =`${10-numguess}`
}
function displaymessage(message){
 loworhigh.innerHTML = `<h2>${message}</h2>`
}
function endgame(guess){
 userInput.value =''
 userInput.setAttribute('disabled','')
 p.classList.add('button')
 p.innerHTML= `<button id ="newgame">start new game</button>`
 startover.appendChild(p)
 playgame =false;
 newgame()
}
function newgame(guess){
 const newgamebutton = document.querySelector('#newgame')
 newgamebutton.addEventListener('click',function(e){
  randomnumber = parseInt(Math.random())
  prevguess = []
  numguess = 0
  guessSlot.innerHTML = ''
  lastResult.textContent =`${10-numguess}`
  userInput.removeAttribute('disabled','')
  startover.removeChild(p)
  loworhigh.innerHTML = ''
  playgame = true
 })
}
