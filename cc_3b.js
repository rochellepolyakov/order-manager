const inventory = [
  {
    sku: "SKU-001",
    name: "Brownie Tray",
    price: 18.99,
    stock: 45
  },
  {
    sku: "SKU-002",
    name: "4 Tier Cake",
    price: 60.99,
    stock: 50
  },
  {
    sku: "SKU-003",
    name: "Dozen Cupcake",
    price: 12.95,
    stock: 110
  },
  {
    sku: "SKU-004",
    name: "Apple Pie",
    price: 16.99,
    stock: 12
  }
];
inventory.forEach(product => {
  console.log(
    `${product.sku} | ${product.name} | $${product.price} | Stock: ${product.stock}`
  );
});
inventory.push({
  sku: "SKU-005",
  name: "Pancake Cake",
  price: 19.99,
  stock: 100
});
const removedItem = inventory.pop();
console.log(`Removed item: ${removedItem.sku} - ${removedItem}`);
inventory[0].price = 25.99;
inventory[1].stock += 30;
console.log(inventory);

const orders = [
  {
    orderId: "ORD-1001",
    items: [
      { sku: "SKU-001", qty: 5 },
      { sku: "SKU-003", qty: 8 }
    ]
  },
  {
    orderId: "ORD-1002",
    items: [
      { sku: "SKU-004", qty: 10 } // might fail if the stock is low
    ]
  }
];
function processOrder(order) {
let total = 0;
for (let item of order.items) {
let product = inventory.find(p => p.name === item.sku);
if (!product) {
return `Order ${order.orderId}: Item ${item.sku} not found`;
}

if (product.stock < item.qty) {
return `Order ${order.orderId}: Not enough stock for ${item.sku}`;
}
}
// Second pass: deduct stock and calculate total
for (let item of order.items) {
let product = inventory.find(p => p.name === item.sku);
product.stock -= item.qty;
total += product.price * item.qty;
}
return `Order ${order.orderId} processed. Total: $${total}`;
}
orders.forEach(order => {
console.log(processOrder(order));
});
const totalInventoryValue = inventory.reduce((total, product) => {
return total + (product.price * product.stock);
}, 0);

console.log("Total inventory value:", totalInventoryValue);
const lowStockItems = inventory.filter(product => product.stock <= 5);

console.log("Low stock items:", lowStockItems);
const priceList = inventory.map(product => {
return `${product.name} - $${product.price}`;
});
console.log("Price list:", priceList);
