const moneyElement = document.getElementById("money")
moneyElement.textContent = "Money 0" ;

const buttonElement = document.getElementById("button")

function onClick() {
  alert(hi)
}

buttonElement.addEventListener('click',onClick)

let number = 1


const countElement = document.getElementById("count")

function oncount() {
  const numberElement = document.getElementById('number')
  number = number + 1
  numberElement.textContent = number;
}

countElement.addEventListener('click' , oncount)


const imageElement = document.getElementById('image')
