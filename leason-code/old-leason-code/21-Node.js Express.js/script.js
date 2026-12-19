
const fs = require('fs')
function question1() {
  console.time(`test`)
fs.readFile('./hello.txt', (err, data) => {

const directions = data.toString();         
const directionsArray = directions.split('');
const answer = directionsArray.reduce((acc, currentValue) => {   
if (currentValue === '(') {
return acc += 1
} else if (currentValue === ')') {

return acc -= 1
}
return acc                                   
}, 0)                                      
console.log('floor:', answer);
})
  console.timeEnd(`test`)
}
question1()