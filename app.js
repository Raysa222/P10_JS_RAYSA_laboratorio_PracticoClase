// // //ejercicio 1
// // let nombre="Ana";
// // let edad="25";
// // let estatura="1.75";
// // let activo= true;
// // console.log(nombre);
// // console.log(edad);
// // //ejercicio 2:
// // let nombrePersona="Carlos";
// // let Edad="27";
// // let carrera="Economia";
// // let promedio="100";
// // //ejercicio 3
// // let Nombre=prompt("Ingrese nombre");
// // console.log("Bienvenido"+ Nombre);
// // //ejercicio 4 planteado
// // let Persona=prompt("Ingrese nombre");
// // console.log("Bienvenida"+ Persona);
// // let Ciudad=prompt("Ingrese ciudad de origen");
// // console.log("Ciudad:"+ Ciudad);
// // let Edad1=prompt("Ingrese su edad");
// // console.log("Su edad es: "+ Edad1);
// // //ejercicio 4 operadores relacionales
// // let edad2=Number(prompt("ingrese"));
// // if(edad2>=18){
// //     console.log("Es mayor de edad");
// // }
// // //ejercicio 5
// // let numero1=Number(prompt("Ingrese primer numero"));
// // let numero2=Number(prompt("Ingrese segundo numero"));
// // if(numero1==numero2){
// //     console.log("Son iguales");
// // }
// // else if(numero1>numero2){
// //     console.log("El primer numero es mayor");
// // }
// // else{
// //     console.log("El segundo numero es mayor");
// // }

// let nota=Number(prompt("Ingrese nota"));
// if(nota>=51){
//     console.log("Aprobado");
// }else{
//     console.log("Reprobado");
// }
//ejercio 6
// let EdadM=Number(prompt("Ingrese su edad: "));
// if(EdadM>=18){
//     console.log("Es mayor de edad");
// }else
// {
//     console.log("Es menor de edad");
// }
// let nota=Number(prompt("Ingrese su nota: "));
// if(nota>=90){
//     console.log("Excelente");
// }
// else if(nota>=70){
//     console.log("Bueno");
// }
// else if(nota>=51){
//     console.log("Regular")
// }
// else{
//     console.log("Reprobado");
// }
// let opcion=Number(prompt("Ingrese opcion"));
// switch(opcion){
//     case 1:
//     console.log("Registrar");
//     break;

//     case 2:
//     console.log("Modificar");
//     break;

//     default:
//     console.log("Opcion invalida");
// }
// let opcion=Number(prompt("Ingrese opcion"));
// switch(opcion){
// case 1:
// console.log("Enero");
// break;

// case 2:
// console.log("Febrero");
// break;

// case 3:
// console.log("Marzo");
// break;

// case 4:
// console.log("Abril");
// break;

// case 4:
// console.log("Mayo");
// break;

// default:
// console.log("Opcion invalida");
// }

let numero=Number(prompt("Ingrese rango para hallar factorial:"));
let aux=1;
for(let i=numero ;i>=1;i --){
    if(numero==0){
        console.log("1");
    }
    else{
        aux=aux*i;
        
    }
}
console.log(aux);
PARTE 7

