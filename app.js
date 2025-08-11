let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = []
let numeroMaximo = 10;
console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto){
    let elementoHtml = document.querySelector(elemento);
    elementoHtml.innerHTML = texto;
    return;

}

function verificarIntento()
{
    let numerodeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    console.log(numeroSecreto);
    if(numerodeUsuario === numeroSecreto)
    {
       asignarTextoElemento('p',`Acertaste al numero en ${intentos}  ${(intentos === 1) ? 'intento' : 'intentos'}`);
       finJuego();
    } 
    else 
    {
        //el usuario no acertó.
        if(numerodeUsuario > numeroSecreto)
        {
            asignarTextoElemento('p','El numero secreto es menor');
        }
        else 
        {
            asignarTextoElemento('p','El numero secreto es mayor');
        }
       intentos++;
       limpiarCaja();
    }
    
    
    return;
}
function limpiarCaja(){

    document.querySelector("#valorUsuario").value="";

}

function generaNumeroSecreto(){

    let numeroGenerado =  Math.floor(Math.random()*numeroMaximo)+1;
    //Si el numero gnerado está incluido en la lista

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    if(listaNumerosSorteados.length == numeroMaximo)
    {
      asignarTextoElemento('p','Ya se sortearon todos los numeros posibles');
    }
    else
    {
        //si el numero generado esta incluido en la lista
        if(listaNumerosSorteados.includes(numeroGenerado))
            {
        return generaNumeroSecreto();
        }
        else
            {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }

}

function finJuego(){
    
    limpiarCaja();
    document.getElementById('reiniciar').removeAttribute('disabled')
    return;
}

function nuevoJuego(){
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números
    condicionesIniciales();
    //generar el número aleatorio
    //Indicar mensaje de intervalo de numeros
    //generar numero aleatorio
    //Deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    // Inicializar el numero de intentos
    

}

function condicionesIniciales(){
    asignarTextoElemento("h1","Juego de numero secreto");
    asignarTextoElemento("p","Indica un numero del 1 al 10");   
    numeroSecreto = generaNumeroSecreto();
    intentos = 1; 
}

condicionesIniciales();