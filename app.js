// let a =13;

// let b =12;

// let max = (a > b || a) && b;
// console.log(max);

// const avto = {
//   name: "Taho",
//   year: "2026",
//   color: ["black", "while"],
//   price: 200_000,
// };

// avto.name = avto.name.toLowerCase();
// console.log(avto.name);
// console.log(avto);
// delete avto.price;
// console.log(avto);

// const mycar = {
//   name: "Porsh",
//   year: "2026",
//   color: ["black", "while"],
//   price: 300_000,
// };

// avto.name = avto.name.toLowerCase();
// console.log(avto.name);
// console.log(avto);
// delete avto.price;
// console.log(avto);

// let users = [
//   {
//     id: 1,
//     name: "Diyorbek",
//     grade: 4.7,
//     money: 20000,
//   },
//   {
//     id: 2,
//     name: "Umidjon",
//     grade: 4.9,
//     money: 60000,
//   },
//   {
//     id: 3,
//     name: "Omadbek",
//     grade: 4,
//     money: 150000,
//   },
//   {
//     id: 4,
//     name: "Abdulloh",
//     grade: 3.1,
//     money: 1_000_000,
//   },
// ];

// const middle = {
//   allMoney: 0,
//   middleGrade: 0,
// };
// users.forEach((user) => {
//   middle.alMoney += user.money;
// });

// console.log(middle.alMoney);

// Products array
const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 1200 },
  { id: 2, name: "Phone", category: "Electronics", price: 800 },
  { id: 3, name: "Shirt", category: "Clothes", price: 50 },
  { id: 4, name: "Shoes", category: "Clothes", price: 100 },
  { id: 5, name: "Watch", category: "Accessories", price: 300 },
];

// Users array
const users = [
  { id: 1, name: "Ali", age: 22, isActive: true, role: "user" },
  { id: 2, name: "Vali", age: 25, isActive: false, role: "admin" },
  { id: 3, name: "Sardor", age: 19, isActive: true, role: "user" },
  { id: 4, name: "Madina", age: 28, isActive: true, role: "manager" },
  { id: 5, name: "Aziza", age: 21, isActive: false, role: "user" },
  { id: 6, name: "Jasur", age: 30, isActive: true, role: "admin" },
  { id: 7, name: "Dilshod", age: 24, isActive: false, role: "user" },
  { id: 8, name: "Malika", age: 27, isActive: true, role: "manager" },
  { id: 9, name: "Bekzod", age: 23, isActive: true, role: "user" },
  { id: 10, name: "Shahnoza", age: 26, isActive: false, role: "user" },
];

// 1-masala: Eng qimmat productni topish
function getMostExpensiveProduct(products) {
  return products.reduce(
    (max, p) => (p.price > max.price ? p : max),
    products[0],
  );
}

const expensive1 = getMostExpensiveProduct(products);
console.log(expensive1);
//==================================

// 2-masala: Faqat category bo‘yicha filter
function filterByCategory(products, category) {
  return products.filter((p) => p.category === category);
}
console.log(filterByCategory(products, "Clothes"));
//==================================

// 3-masala: Barcha narxlarni hisoblash
function getTotalPrice(products) {
  return products.reduce((total, p) => total + p.price, 0);
}
console.log(getTotalPrice(products));
//==================================

// 4-masala: Yangi mahsulot qo‘shish (id avtomatik)
function addProduct(products, newProduct) {
  const maxId = products.reduce((max, p) => (p.id > max ? p.id : max), 0);
  const productWithId = { id: maxId + 1, ...newProduct };
  return [...products, productWithId];
}
const updatedProducts = addProduct(products, {
  name: "Bag",
  category: "Accessories",
  price: 150,
});
console.log(updatedProducts);
//==================================

// 5-masala: Chegirma berish
function applyDiscount(products, discount) {
  // discount %
  return products.map((p) => ({ ...p, price: p.price * (1 - discount / 100) }));
}
console.log(applyDiscount(products, 10));
//==================================

// 6-masala: Faqat name array
function getProductNames(products) {
  return products.map((p) => p.name);
}
console.log(getProductNames(products));
//==================================

// 7-masala: Active userlarni ajratib olish
function getActiveUsers(users) {
  return users.filter((u) => u.isActive);
}
console.log(getActiveUsers(users));
//==================================

// 8-masala: Eng yoshi katta user (filter + sort)
function getOldestUser(users) {
  return users.slice().sort((a, b) => b.age - a.age)[0];
}
console.log(getOldestUser(users));
//==================================

// 9-masala: Barcha userlarni active qilish
function activateAllUsers(users) {
  return users.map((u) => ({ ...u, isActive: true }));
}
console.log(activateAllUsers(users));
//==================================

// 10-masala: Yangi user qo‘shish
function addUser(users, newUser) {
  const maxId = users.reduce((max, u) => (u.id > max ? u.id : max), 0);
  return [...users, { id: maxId + 1, ...newUser }];
}
const newUsers = addUser(users, {
  name: "Farruh",
  age: 20,
  isActive: true,
  role: "user",
});
console.log(newUsers);
