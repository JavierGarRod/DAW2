function pedirTemperaturas(){
    var temperaturas=prompt("Inserte las temperaturas separadas por coma: ")
    var validas=[]
    var numeros = temperaturas.split(",");

    for (var num of numeros) {
    var temperatura = num.trim();

    if (isNaN(temperatura) && temperatura >= 0 && temperatura <= 10) {
      validas.push(temperatura);
    } else {
      console.log("Temperatura no válida: " + temperatura);
    }
  }

  return validas;
}

function calcularMedia(temperaturasValidas){
    var suma=0
    var mediaTotal=0
    var cantidad=0

    for(var i=0;i<temperaturasValidas.length;i++){
        suma=suma+temperatura[i]
        cantidad++
    }

    mediaTotal=suma/cantidad

    return mediaTotal
}

function clasificar(temp){
    var clasificacion=""
    switch (temp){
        case temp<10:
            clasificacion="Frio"
            break
        case temp>10 && temp<19:
            clasificacion="Templado"
            break
        case temp>20 && temp<29:
            clasificacion="Calor"
            break
        default:
            clasificacion="Mucha calor"
            break

    }

    return clasificacion
}

function tempMas20(temperaturasValidas){
    var mas20=[]

    for(var temperatura of temperaturasValidas){
        if(temperatura>20){
            mas20.includes(temperatura)
        }
    }

    if(mas20==null){
        alert("No hay ninguna temperaura mayor de 20")
    }

    return mas20
}

var temp=pedirTemperaturas()
var media=calcularMedia(temp)

alert(media.toFixed(1))
alert(clasificar(temp))
alert(tempMas20(temp))