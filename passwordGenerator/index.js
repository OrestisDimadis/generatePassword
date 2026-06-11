const characters =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
  "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
   "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
   "~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

const characters1 =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]
const characters2 =["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
const characters3 =["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
const characters4 =["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"]
const charactres5 = ["!","@","#","$","%","_","/","€"]




let passwordOneEl = document.getElementById("password1");
let passwordTwoEl = document.getElementById("password2");
let complexEl = document.getElementById("complex");
let simpleEl = document.getElementById("simple");

function getRandomCharacter() {
  let randomIndex1 = Math.floor(Math.random() * characters1.length);
  let randomIndex2 = Math.floor(Math.random() * characters2.length);
  let randomIndex3 = Math.floor(Math.random() * characters3.length);
  let randomIndex4 = Math.floor(Math.random() * characters4.length);
  let randomIndex = Math.floor(Math.random() * characters.length);
  return characters1[randomIndex1] + characters2[randomIndex2] + characters3[randomIndex3] + characters4[randomIndex4] + characters[randomIndex];
  
}

function getRandomCharacter2() {
  let randomIndex1 = Math.floor(Math.random() * characters1.length);
  let randomIndex2 = Math.floor(Math.random() * characters2.length);
  let randomIndex3 = Math.floor(Math.random() * characters3.length);
  let randomIndex5 = Math.floor(Math.random() * charactres5.length);
  return characters1[randomIndex1] + characters2[randomIndex2] + characters3[randomIndex3] + charactres5[randomIndex5];
}

function generatePasswords() {
  passwordOneEl.textContent = getRandomCharacter() + getRandomCharacter() + getRandomCharacter() 
  passwordTwoEl.textContent = getRandomCharacter2() + getRandomCharacter2() + getRandomCharacter2()
  complexEl.textContent = "Complex password";
  simpleEl.textContent = "Simple password";
}

passwordOneEl.addEventListener('click', () => {
    
    let textToCopy = passwordOneEl.textContent; 
    navigator.clipboard.writeText(textToCopy);
    alert("Password copied!");
});

passwordTwoEl.addEventListener('click', () => {
    
    let textToCopy = passwordTwoEl.textContent; 
    navigator.clipboard.writeText(textToCopy);
    alert("Password copied!");
});