const cart = [
    {
        id: 1, 
        price: 100
    }
]

cart.push({id: 2, price: 120})
console.log(cart)


console.log(a); // undefined
var a = 10;

console.log(b); // ReferenceError: can not access 'b' before initialization
let b = 20;

function test() {
  if (true) {
    var x = 10;
    let y = 20;
    const z = 30;
  }
  console.log(x); // 10
  console.log(y); // ReferenceError: identifire 'y' id not defined 
  console.log(z); // ReferenceError: identifire 'z' id not defined 
}
test();