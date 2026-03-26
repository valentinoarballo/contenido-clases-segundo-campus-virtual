const nombre = prompt("Ingresa tu nombre:");
const apellido = prompt("Ingresa tu apellido:");
let edad = 23;

console.log(`Hola ${nombre} ${apellido}, tienes ${edad} años.`);

if (edad >= 18) {

  {
    var mensaje = `Hola ${nombre}, eres mayor de edad.`;
  }

  {
    let mensajeLet = `Hola!!! ${nombre}, eres mayor de edad.`;
  }

  console.log(mensaje); // Esto funcionará porque var tiene alcance de función, pero no es recomendable usar var
  console.log(mensajeLet); // Esto generará un error porque mensajeLet no está definido en este ámbito

}