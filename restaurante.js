//Se instala una sola vez en la terminal la herramienta: npm install prompt-sync  (una sola vez y no cada vez que se corra el programa).
//prompt-sync se utiliza para decirle al programa que se detenga y no avance hasta que el usuario ingrese un dato en el teclado y presione Enter; es la manera en la que un computador le pide datos a una persona.


//Lo siguiente (el menú) es la base común sobre la cual se trabajará todos los 5 retos del taller(y es un array de objetos ya que se colocan los datos en forma de propiedades: clave (nombre) y su valor (sopa):  

let menu = [{ nombre: "Sopa", precio: 5000, categoria: "Almuerzo", disponible: true}, 
    {nombre: "Bandeja paisa", precio: 35000, categoria: "Plato principal", disponible: true},
    {nombre: "Arroz con leche", precio: 6500, categoria: "Postre", disponible: true}, 
    {nombre: "Cocacola", precio: 4500, categoria: "Bebida", disponible: false},];
console.log (menu);

//Para pensar: ¿cómo se lee el precio del segundo plato (Bandeja paisa)?
console.log(menu[1].precio);    //el segundo objeto comienza con Bandeja paisa, pero como el índice empieza a contar en 0 e indica la posición de cada elemento en el Array, por eso se coloca el número 1 en este caso.


//RETO 1: MOSTRAR EL MENÚ COMPLETO
function mostrarMenu (parametromenu) {                           //Funcionaría sin función, pero se utiliza una función para poder mostrar la misma función varias veces, osea mostrar el menú varias veces sin repetir código (sin repetir el for una y otra vez).
    for (let d = 0; d < parametromenu.length; d++){           //Se usa for porque la idea es recorrer todos los elementos del Array. d=0 significa empieza aca (las posiciones se cuentan desde 0,1,2....), d < menu.length significa repite una y otra vez mientras que d sea menor que la cantidad de objetos de la variable menú, en este caso d < menu.length equivale a d < 4, d++ significa que después de cada vuelta sume 1 a d, toma el valor actual de d y sumale 1, d empezó siendo 0 tal como se ve al principio del for y esos números se refieren a la posición del array.
        console.log(parametromenu[d].nombre + ": $" + parametromenu[d].precio);     //se coloca d porque indica en que posición del Array está. menu[d] es lo mismo que menu[0] o que menu [1], etc.
    }
}
mostrarMenu(menu);            //esto significa ejecuta la función mostrarMenu ("llamar la función"), y no se coloca signo = porque seria como guardar un valor en una variable y lo que se necesita es llamar la función, es como con una receta: escribir la receta es la funcion, pero para que la receta se lleve a cabo se debe llamar.
//Para pensar:¿por qué conviene pasar menú como parámetro en lugar de usar la variable directamente dentro de la función? ¿Qué pasaría si mañana hubiera menuDia, MenuNoche, MenuFds?
//dentro del parámetro puedo colocar cualquier nombre, incluso una X, si no hay nada dentro del parametro es como si alguien te llama que vayas, pero que no lleves nada; pero si dentro del parametro colocas algo, aunque sea una x, o el nombre que quieras, entonces es como si alguien te dijera que vayas y le lleves un cuaderno, por ejm.
//si dejo el parámetro vacío y escribo mostrarMenu(menu), la función recibe algo, pero no tiene donde guardarlo, es como si alguien me fuera a entregar un cuaderno, pero no tengo una mesa o manos para recibirlo.
//Respuesta a la pregunta: si no coloco algo dentro de parámetro, tendría que escribir varias funciones parecidas por cada menú; en cambio, si coloco una x o la palabra que sea dentro de parámetro, entonces con una sola función me aplica para muchos menus.
//Por ejm, el parámetro es una fotocopiadora, sin parámetro necesito una máquina para hojas verdes, otra para hojas azules y otra para hojas rojas; con parámetro uso una sola fotocopiadora, una misma máquina sirve para todas las hojas.



//RETO 2: SOLO LOS PLATOS DISPONIBLES
function soloDisponibles (x) {           //puedo poner una x o lo que sea, la palabra que desee
    let disponibles = [];         //se crea el Array vacío ([]), sin nada dentro de los corchetes para guardar allí los platos disponibles.
    for (let d = 0; d < x.length; d++) {              //este for permite recorrer todos los platos para ver cuales estan disponibles.
        if (x[d].disponibles === true) {                //revisa si esta disponible o no
          disponibles.push(x[d]);        //si es correcto, guarda la respuesta dentro de los corchetes vacíos  //este push me agrega el plato que esta en la posición d del menú en el arreglo de disponibles.
          };
    };
    return disponibles;            //devuelve con el dato de solo los platos disponibles
};
let resultado = soloDisponibles (menu);
console.log (resultado);


//RETO 3: TOMAR EL PEDIDO DE UNA MESA
let pedido = [];
pedido.push (menu[0]);       //hacer push para meter datos dentro del arreglo; con push coloco el plato dentro de pedido
pedido.push (menu[1]);
pedido.push (menu[3]);

console.log (pedido);   //este imprime los 3 menus

let eliminado = pedido.pop ();        //pop elimina el último elemento del arreglo
console.log (eliminado);
console.log (pedido);    //este imprime el pedido final


//RETO 4: COBRAR LA CUENTA CON IVA
function calcularCuenta (pedido) {
    let subtotal = 0;              //aqui es para guardar el total de la suma del valor de todos los platos
    for (let d = 0; d < pedido.length; d++) {   // se recorre el pedido plato por plato
        subtotal = subtotal + pedido [d].precio;  //se suma cada plato al total
    };
    let iva = subtotal * 0.19;    //iva
    let total = subtotal + iva;   //total final
    return total;
};
let totalPagar = calcularCuenta (pedido);
console.log("Total con iva: ", totalPagar);

// console.log(iva);     //mostrar variable iva fuera de la función    //da como resultado iva is nor defined



