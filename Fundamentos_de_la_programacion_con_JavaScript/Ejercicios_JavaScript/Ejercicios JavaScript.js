// Para empezar a dominar JavaScript vamos a realizar una serie de ejercicios, desde los más
//  fáciles a los más difíciles:

//NOTA IMPORTANTE: SE METEN LOS EJERCICIOS DENTRO DE FUNCTION PARA PODER EJECUTARLOS MEJOR X EJEMPLO PARA VER SOLO EL EJERCICIO 2 LLAMAMOS A LA FUNCION ejercicio2(), para no rellenar de continuo todo al comprobar en console.log

// 1● Has hecho una compra y sabes el precio del producto y su iva. Haz un script que te calcule el precio total que vas a pagar por tu compra.
function ejercicio1(){
    let precio=100;
    let iva=15;
    let precioTotal=(precio*(1+(iva/100)));

    console.log("precio:" + precio);
    console.log("iva :"+ iva)
    console.log("precio con iva :"+ precioTotal);
}
//ejercicio1();


//  2● En una variable tienes el lado de un cuadrado, debes escribir un programa que te calcule el área y el perímetro del cuadrado y lo printee.
function ejercicio2(){
    let lado_cuadrado=10;
    function cuadrado_area_perimetro(lado){
        let perimetro=lado*4;
        let area=Math.pow(lado,2);   
        console.log("el area del cuadrado con lado "+ lado +" es "+area);
        console.log("el perimetro del cuadrado con lado "+ lado +" es " +perimetro);
    }
    cuadrado_area_perimetro(lado_cuadrado);
}
//ejercicio2();

//  3● En este ejercicio debes pedir dos números enteros y devolver el cociente de dividir el
//  primero entre el segundo, pero si este es cero no debe hacer la división, sino lanzar 
// un mensaje de error.
// CON EL PROMPT EN JAVASCRIPT SIRVE PARA MOSTRAR UNA VENTANA EMERGENTE QUE LE PIDE AL USUARIO QUE INTRODUZCA ALGUN DATO, LUEGO CON EL PARSEINT LO CONVERTIMOS EN UN NUMERO YA QUE LO INTRODUCIDO ES TEXTO, SI NO METEMOS NADA LA VARIABLE SERA NULL
function ejercicio3(){
    let numero1=parseInt(prompt("introduce el primer número entero"));
    let numero2=parseInt(prompt("introduce el segundo número entero"));
    if (numero2!=0){
        let resultado=numero1/numero2;
        console.log("el cociente(resultado) de dividir el numero1 entre el numero 2 es "+ resultado);
    }else{
        console.error("el segundo numero no puede ser un cero")
    }
}
//ejercicio3()

//  4● En este ejemplo el usuario tecleará dos números. Debe devolver la diferencia entre 
// el mayor y el menor.
function ejercicio4(){
    let numero3=parseInt(prompt("introduce el primer número entero"));
    let numero4=parseInt(prompt("introduce el segundo número entero"));
    if (numero3>numero4){
        let resta=numero3-numero4;
        console.log("la diferencia del primero con el segundo es "+resta)
    }else{
        let resta=numero4-numero3;
        console.log("la diferenica del segundo con el primero es :"+ resta)
    }
}

//  5● Una tienda aplica un descuento del 15% para las compras que incluyan más de 10 
// artículos iguales cuyo precio sea superior a 40 euros. Tu programa debe comprobar 
// y calcular la cantidad a pagar sabiendo el número de artículos y el precio de cada 
// uno.

function ejercicio5(){
    let cantidadArticulos=parseInt(prompt("¿cuántos artículos vas a comprar?"));
    let precioArticulo=parseFloat(prompt("Dame el precio del artículo"));
    let totalCuenta=cantidadArticulos*precioArticulo;
    const descuento=0.85
    
    if (cantidadArticulos>10 && precioArticulo>40){
        totalCuenta*=descuento;
        console.log("tiene descuento del 15% y la cantidad a pagar es "+totalCuenta)
    }else{
        
        console.log("No tiene descuento y la cantidad a pagar es: "+totalCuenta)
    }
}


//  6● Se trata de pedir al usuario que teclee un número entre 1 y 5, si escribe alguno que 
// esté fuera de ese rango deberá volver a pedir el número.
function ejercicio6(){
    let numero=parseInt(prompt("introduce un número entero: "));
    while(numero<1||numero>5){
        numero=parseInt(prompt(" el número introducido no es valido,introduce un número entero: "));
    }
    console.log("numero introducido es ok ya que esta entre 1 y 5");
}
//ejercicio6();



//  7● Determinar si el número que teclea el usuario es primo o no. Recordar que un 
// número primo es el que solo puede dividirse por si mismo y por la unidad.
function ejercicio7(){
    let numero=parseInt(prompt("introduce un número mayor que 0:"))
    let contador=0;
    for (let i=2;i<numero;i++){//ponemos desde el 2 y hasta el numero -1 ya que entre 1 y entre el mismo número ya sabemos que es divisible.
        if(numero%i==0){
            contador+=1;
            break;
        }
    }
    if(contador==0){
        console.log("el número es primo");
    }else{
        console.log("no es primo")
    }
}
//ejercicio7();

//  8● Este script le pide al usuario que vaya tecleando números enteros positivos hasta 
// que el usuario ingrese el 0. En este caso el programa acaba mostrando el valor 
// máximo y mínimo de los números tecleados.
function ejercicio8(){
    let numero=parseInt(prompt("introduce un número positivo, si introduces 0 terminamos"));
    if(numero==0){
        console.log("no hay datos a verificar"); 
        return;   
    }
    let minimo=numero;
    let maximo=numero;

    while(numero!=0){
        numero=parseInt(prompt("introduce otro número positivo, si introduces 0 terminamos"));
        if(numero!=0){
            if(numero>maximo) numero=maximo;//si solo hay una linea no hace falta poner {} es mas limpio
            if(numero>minimo) numero=minimo;
        }
    }
    console.log("el número máximo es:"+ maximo)
    console.log("el número minimo es: "+ minimo)

}
//ejercicio8();



//  9● En este script deberás crear un array para guardar los nombres de los días de la 
// semana, empezando por 0 para el domingo. Para comprobar el funcionamiento pide 
// al usuario un número entre 0 y 6 y devuelve el nombre del día. Se supone que el 
// dato tecleado estará entre 0 y 6.
function ejercicio9(){
    const diaSemana=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
    let numero_dia=parseInt(prompt("introduce el día de la semana (entre 0 y 6"));
    if (numero_dia>0&&numero_dia<7){
        console.log("el día elegido es: "+diaSemana[numero_dia]);
    }else{
        console.warn("dia incorrecto, el número a introducir es de 0 a 6");
    }
}
//ejercicio9()

//  10● Sin usar métodos del objeto array, diseña una función llamada sumaLista() capaz de
//  sumar todos los números que forman el array que se le pase como argumento.
function ejercicio10(){
    function sumaLista(lista){
    let suma=0;
    for(let i=0;i<lista.length;i++){
        suma+=lista[i];
    }
    return suma;
}
let arraynumeros=[5,10,6];
let resultado=sumaLista(arraynumeros);
console.log("la suma de mi lista es :"+resultado);
}
//ejercicio10()


//  11● En este ejempo debes crear una función que reciba como argumento una letra y 
// devuelva verdadero o falso (tru o false) dependiendo de si es una vocal o no. Debe 
// funcionar igual con mayúsculas y con minúsculas y por supuesto usando arrays.
function ejercicio11(){
    function es_palabra(letra){
        let minuscula=letra.toLowerCase();//pasandolo a minusculas evitamos comprobar AEIOU en mayusculas
        const vocales=["a","e","i","o","u"];
        let arrayPalabra=minuscula.split("");
        for(let i=0;i<arrayPalabra.length;i++){
            if(
                arrayPalabra[i]=="a"||
                arrayPalabra[i]=="e"||
                arrayPalabra[i]=="i"||
                arrayPalabra[i]=="o"||
                arrayPalabra[i]=="u"
            ){
                console.log(true);
                return;//si devuelve true termina con el return y si no encuentra nada sale del for y devuelve false
            }
        }
        console.log(false);
    }
    es_palabra("CASA");
}
//ejercicio11();


//  12● Escribe una función que reciba como argumento un array y que devuelva una 
// cadena de caracteres formada por los elementos del array separados por un guión.

function ejercicio12(){
    function unir_array(myArray){
        let unido=myArray.join("-");
        console.log (unido);
    }
    unir_array(elArray=["casa","perro","gato"]);
}
//ejercicio12()


//  13● Un tienda vende monitores, teclados y ratones. Los precios se almacenan en una 
// estructura array donde cada elemento es un par producto - precio. Diseña una 
// función que reciba como argumento el nombre de un producto (minúscula) y 
// devuelva su precio.

function ejercicio13(){
    let datos=[["monitor1",200],["teclado1",20],["raton1",30],["monitor2",202],["teclado2",22],["raton2",32]];
    function precioArticulo(articulo){
        for(let i=0;i<datos.length;i++){
            if(datos[i][0]==articulo){
                console.log(datos[i][1]);
                return;//con el return salimos y no se ejecuta el otro console.log
            }
        }
        console.log("articulo no encontrado");
    }
    let artBuscar=prompt("indica el art. a bucar su precio");
    precioArticulo(artBuscar);
}
//ejercicio13();