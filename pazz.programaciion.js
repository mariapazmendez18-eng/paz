//1. ¿Qué es una estructura repetitiva? 
//Una estructura repetitiva de programación que permite repetir una o varias instrucciones varias veces

//2. ¿Cuál es la diferencia entre for, while y do while? 
// For: Sabes cuantas veces repetir
//while: No sabes cuando termina
//Do while: Necesitas ejecutar al menos una vez de verificar

//3. ¿Qué sucede si la condición de un ciclo nunca se vuelve falsa?   
//se vuelve un bucle infinito

//4. ¿Para qué sirven un contador y un acumulador?

//5. ¿Qué es un arreglo?
//Son estructuras de datos que permiten almacenar varios valores dentro de una misma variable

//6. ¿Desde qué número comienzan las posiciones de un arreglo?

//7. ¿Qué diferencia existe entre push() y pop()?
//push():
//pop():

//8. ¿Para qué sirven length, includes() e indexOf()?
//Length:
//Includes():
//IndexOf():

//9. ¿Qué es un objeto en JavaScript?
//10. ¿Qué son las propiedades y los valores de un objeto?
//11. ¿Cómo se accede a una propiedad de un objeto?

function ejerc1() {
    let numeros = [];

    for (let i = 1; i <= 100; i++) {
        numeros.push(i);
    }
    console.log(numeros);
}

function ejerc2() {
    let numeros = [];
    let multiplicacion = 0
    for (let i = 1; i <= 100; i++) {
        numeros.push(i);
    }
    console.log()
}

function ejerc3() {

    let numeros;
    let suma = 0;
    let promedio = 0;
    let mayores = 0;

    for (let i = 0; i <= 10; i++) {
        let numeros = prompt("Ingrese un número: ");
        suma = suma + numeros;

        if (numeros > 10) {
            mayores++
        }
    }

    promedio = suma / 10
        console.log("La suma es: " + suma);
        console.log("El promedio es: " + promedio);
        console.log("La cantidad de números mayores a 10 es: " + mayores);

}// ejerc3()

function ejerc4() {
    let numeros ;
    let mayor = 0;
    let menor = 0;
    let random = Math.floor(Math.random() * 100) + 1
    let intentos = 0
   
    while (num !== random) {
    let num = parseint(prompt("ingrese el numero"))
        if(num >random){
            alert("El número ingresado es mayor al número aleatorio");
        }
        intentos++
    alert("El número aleatorio es: " + random);
    }
    alert("El número aleatorio es: " + random);
}

function ejerc5() {
    let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let mayor = 0;
    let menor = 0;
    suma = 0;
    for (let i = 0; i < 10; i++) {
        if (numeros[i] > mayor) {
            mayor = numeros[i];
        }
        if (numeros[i] < menor) {
            menor = numeros[i];
        }
    }
    suma = menor + mayor;
    alert("El número mayor es: " + mayor);
    alert("El número menor es: " + menor);
    alert("La suma del número mayor y menor es: " + suma);
}//ejerc5()

function ejerc6(){
    let nombres = ["Carlos", "Ana", "Pedro", "Lucia", "Martin"];

}