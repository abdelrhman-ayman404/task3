const student = {
  name: "Mohamed",
  age: 21,
  major: "Computer Engineering",

  
  address: {
    city: "Alexandria",
    country: "Egypt"
  },

  
  introduce: function () {
    console.log(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
  }
};
console.log(student.name);         
console.log(student["major"]);      


console.log(student.address.city);


student.email = "mohamed@gmail.com";


student.age = 22;

console.log(student);


student.introduce();




const cart = [
  {
    name: "Keyboard",
    price: 40,
    quantity: 2
  },
  {
    name: "Mouse",
    price: 20,
    quantity: 1
  },
  {
    name: "Monitor",
    price: 200,
    quantity: 1
  },
  {
    name: "USB Cable",
    price: 10,
    quantity: 3
  }
];



console.log("Products:");

cart.forEach(item => {
  console.log(`${item.name} - $${item.price}`);
});




const productNames = cart.map(item => item.name);

console.log("Product Names:");
console.log(productNames);



const expensiveItems = cart.filter(item => item.price > 30);

console.log("Expensive Products:");
console.log(expensiveItems);




const total = cart.reduce((sum, item) => {
  return sum + item.price * item.quantity;
}, 0);

console.log("Total Price = $" + total);
const jsonData = JSON.stringify(cart);

console.log("JSON String:");
console.log(jsonData);
const parsedData = JSON.parse(jsonData);

console.log("Parsed Object:");
console.log(parsedData);