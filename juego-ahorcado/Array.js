/*-----------------------------------------------*/
/* array: Lista de elementos ordenados de manera secuencial
*/
/*-----------------------------------------------
1.SINTAXIS Array()

*/

let listaDeProfesores= Array('Vanessa','Javier','Nestor')

console.log(listaDeProfesores)

let numerosEnteros=Array(1,2,3,4,5)
console.log(numerosEnteros)

let numeroUnico=Array(5)
/*Si se hace un array con solo un valor numerico dentro (como la linea anterior) 
el sistema toma este array(constructor array) como un array vacio que espera 5 elementos en el futuro,
 Si se quiere definir un array con un solo valor numerico debe realizare por medio de la sintaxis literla de un array*/

 /* SINTAXIS LITERAL */

 let unSoloNumero=[5]
 console.log(unSoloNumero)

 let arrayVacio=[]
 console.log(arrayVacio)

 let arrayVacioConstructor=Array()
 console.log(arrayVacioConstructor)

 /* ARRAY MIXTO */

 let numerosArray=Array(1,2,3,4,5)
 let acum=0
 for (let suma=0; suma<numerosArray.length;suma++){
    acum+=numerosArray[suma]
    console.log(acum)
 }
 suma=numerosArray[0]+numerosArray[1]+numerosArray[2]+numerosArray[3]+numerosArray[4]
 numerosArray.pop(6)