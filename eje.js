const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const inventario = [];

let siguienteId = 1;

function mostrarMenu() {

    console.log("\n===== SISTEMA DE INVENTARIO =====");
    console.log("1. Registrar un producto");
    console.log("2. Mostrar todos los productos");
    console.log("3. Buscar un producto por ID");
    console.log("4. Salir");

    rl.question("Seleccione una opcion: ", (respuesta) => {

        let opcion = Number(respuesta);

        switch (opcion) {

            case 1:
                registrarProducto();
                break;

            case 2:
                mostrarProductos();
                break;

            case 3:
                buscarProducto();
                break;

            case 4:
                console.log("Gracias por utilizar el sistema.");
                rl.close();
                break;

            default:
                console.log("Error: Opcion no valida.");
                mostrarMenu();
        }
    });
}

function registrarProducto() {

    console.log("\n===== REGISTRO DE PRODUCTOS =====");

    rl.question("Ingrese el nombre del producto: ", (nombre) => {

        if (nombre.trim() === "") {

            console.log("Error: El nombre no puede estar vacio.");
            registrarProducto();

        } else {

            rl.question("Ingrese el precio: $", (respuesta) => {

                let precio = Number(respuesta);

                if (isNaN(precio) || precio <= 0 || !isFinite(precio)) {

                    console.log("Error: Precio no valido.");
                    registrarProducto();

                } else {

                    rl.question("Ingrese la cantidad en stock: ", (respuesta) => {

                        let stock = Number(respuesta);

                        if (respuesta.trim() === "" ||
                            isNaN(stock) ||
                            !Number.isInteger(stock) ||
                            stock < 0) {

                            console.log("Error: Stock no valido.");
                            registrarProducto();

                        } else {

                            const producto = {
                                id: siguienteId,
                                nombre,
                                precio,
                                stock
                            };

                            inventario.push(producto);

                            siguienteId++;

                            console.log("Producto registrado correctamente.");
                            console.log("ID asignado: " + producto.id);

                            mostrarMenu();
                        }
                    });
                }
            });
        }
    });
}

function mostrarProductos() {

    console.log("\n===== INVENTARIO DE PRODUCTOS =====");

    if (inventario.length === 0) {

        console.log("El inventario se encuentra vacio.");

    } else {

        for (let i = 0; i < inventario.length; i++) {

            const { id, nombre, precio, stock } = inventario[i];

            console.log("-----------------------------");
            console.log("ID: " + id);
            console.log("Nombre: " + nombre);
            console.log("Precio: $" + precio.toFixed(2));
            console.log("Stock: " + stock);
        }

        console.log("-----------------------------");
        console.log("Total de productos: " + inventario.length);
    }

    mostrarMenu();
}

function buscarProducto() {

    console.log("\n===== BUSQUEDA DE PRODUCTOS =====");

    rl.question("Ingrese el ID del producto: ", (respuesta) => {

        let idBuscado = Number(respuesta);

        if (isNaN(idBuscado) ||
            !Number.isInteger(idBuscado) ||
            idBuscado <= 0) {

            console.log("Error: Ingrese un ID valido.");

        } else {

            const producto = inventario.find(
                producto => producto.id === idBuscado
            );

            if (producto !== undefined) {

                console.log("Producto encontrado.");
                console.log("ID: " + producto.id);
                console.log("Nombre: " + producto.nombre);
                console.log("Precio: $" + producto.precio.toFixed(2));
                console.log("Stock: " + producto.stock);

            } else {

                console.log("Producto no encontrado.");
            }
        }

        mostrarMenu();
    });
}

mostrarMenu();