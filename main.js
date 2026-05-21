function extractNumbers(str) {
    return str.match(/\d/g).map(Number);
}

console.log(extractNumbers("a1fg5hj6"));



function fib(a = 0, b = 1) {
    if (a > 144) return;

    console.log(a);

    setTimeout(() => {
        fib(b, a + b);
    }, 1000);
}

fib();

// 3
async function getProducts() {
    try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();

        data.forEach(item => {
            console.log(item.title);
        });

    } catch (error) {
        console.error("Ошибка:", error);
    }
}

getProducts();


const counter = document.getElementById("counter");

    let number = 0;

    const interval = setInterval(() => {
      number++;

      counter.textContent = number;

      if (number === 100) {
        clearInterval(interval);
      }
    }, 1);



async function loadProducts() {
    const res = await fetch("products.json");
    const data = await res.json();

    const filtered = data.filter(p => p.inStock);

    const container = document.getElementById("products");

    filtered.forEach(p => {
        const div = document.createElement("div");
        div.textContent = `${p.name} - $${p.price}`;
        container.appendChild(div);
    });
}

loadProducts();