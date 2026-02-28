//Declaración del arreglo de los productos
const products = [
    { id: 101, name: "mAcBook PrO", price: 2500, inStock: true },
    { id: 102, name: "iPhOnE 15", price: 1200, inStock: false },
    { id: 103, name: "AiRpOds mAx", price: 500, inStock: true },
    { id: 104, name: "iPaD AiR", price: 800, inStock: true },
    { id: 105, name: "ApPle WaTcH", price: 400, inStock: false }
];

//Creacion de la funcion getProducts y la promesa
function getProducts() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Descargando productos...");

            const success = true;

            if (success) {
                resolve(products); 
            } else {
                reject('El proceso ha fallado');
            }

        }, 2000);
    });
}

//Creacion de la funcion asincrona
async function initInventory() {
    try {
        const data = await getProducts(); 

        const list = document.getElementById("inventory-container");

        //transformando atributos de los productos
        const transformedProducts = data.map(product => {
            return {
                ...product, 
                name: product.name.toLowerCase(), 
                price: product.price * 1.15 
            };
        });

        //Modificando el DOM para que se vean los productos
        transformedProducts.forEach(product => {

            // Creación de elementos del DOM
            const item = document.createElement("div");
            const title = document.createElement("h3");
            const price = document.createElement("p");
            const stock = document.createElement("p");

            const button = document.createElement("button");
            button.textContent = "Comprar";

            // Función que sincroniza el estado del objeto con la vista
            function renderCard() {

                title.textContent = product.name;
                price.textContent = "Precio: $" + Math.round(product.price);

                if (product.inStock) {
                    stock.textContent = "Stock: Disponible";
                    item.style.backgroundColor = "green";
                    button.disabled = false;
                } else {
                    stock.textContent = "Stock: Agotado";
                    item.style.backgroundColor = "red";
                    button.disabled = true;
                }
            }

            // Evento que cambia el estado del objeto y actualiza el DOM
            button.addEventListener("click", () => {
                if (product.inStock) {
                    product.inStock = false;   
                    renderCard();              
                }
            });

            item.appendChild(title);
            item.appendChild(price);
            item.appendChild(stock);
            item.appendChild(button);

            renderCard(); 
            list.appendChild(item);
        });

    } catch (error) {
        console.error("Error al cargar el inventario", error);
    }
}

initInventory(); 