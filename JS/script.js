function sumar(){

    // declaras variables
    const n1 = parseInt (document.getElementById('n1').value);
    const n2 = parseInt (document.getElementById('n2').value);

    const suma = n1+n2;
//mostrar resultado en input con .value
    document.getElementById ('resultado1').value = suma;
    document.getElementById('btsuma').style.background='blue';

    //mostrar resultado con etiqueta 
    document.getElementById ('resultado2').innerText =(`total: ${suma}`);

    //innerhtml

    document.getElementById('resultado3').innerHTML=(`<h4>total:${suma}</h4> `);

    //alerta ventana emergente

    alert(`el resultado de la suma es: `+ suma);

}

function dividir(){
      // declaras variables
    const n1 = parseInt (document.getElementById('n1').value);
    const n2 = parseInt (document.getElementById('n2').value);

    const dividir = n1/n2;
//mostrar resultado en input con .value
    document.getElementById ('resultado1').value = dividir;
    document.getElementById('btdividir').style.background='blue';
}

function restar(){
        // declaras variables
    const n1 = parseInt (document.getElementById('n1').value);
    const n2 = parseInt (document.getElementById('n2').value);

    const restar = n1-n2;
//mostrar resultado en input con .value
    document.getElementById ('resultado1').value = restar;
    document.getElementById('btrestar').style.background='blue';
}

function multiplicar(){
    // declaras variables
    const n1 = parseInt (document.getElementById('n1').value);
    const n2 = parseInt (document.getElementById('n2').value);

    const multiplicar = n1*n2;
//mostrar resultado en input con .value
    document.getElementById ('resultado1').value = multiplicar;
    document.getElementById('btmultiplicar').style.background='blue';
}


//calcular edad

function calcularEdad(){

    const fechaNacimiento = new Date(document.getElementById('fechaNacimiento').value);
    const fechaActual = new Date()

// calcular edad
    let edadCalcular = fechaActual.getFullYear()-fechaNacimiento.getFullYear();

    if (fechaActual.getMonth() < fechaNacimiento.getMonth() || 
    fechaActual.getMonth() == fechaNacimiento.getMonth() &&
    fechaActual.getDay() < fechaNacimiento.getDay()
    )
    { 
        edadCalcular--;  
    }

// mostrar resultado 
    document.getElementById('resultadoEdad').value=edadCalcular;

}


function calcularventa (){
    let valor = parseFloat(document.getElementById('valor').value);
    let cantidad = parseFloat(document.getElementById('cantidad').value);

    let subtotal = valor * cantidad
    let iva = subtotal * 0.19
    let total = subtotal + iva

    document.getElementById('subtotal').value= subtotal.toLocaleString();
    document.getElementById('iva').value = iva.toLocaleString();
    document.getElementById('total').value = total.toLocaleString();
    
    
    
}


