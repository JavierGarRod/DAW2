enum Partido{
    Azul, Verde, Morado
}

interface Votable{
    votar():boolean
}

class Votante implements Votable{
    public nombre:String
    private dni:String
    private edad:number
    private haVotado:boolean

    constructor(nombre:String, dni:String, edad:number, haVotado:boolean){
        this.nombre=nombre
        this.dni=dni
        this.edad=edad
        this.haVotado=false
    }

    votar():boolean{
        var votar:boolean=false
        if(this.edad>=18 && this.haVotado){
            votar=true
        }

        return votar
    }
}

class Candidato extends Votante{
    private partido:Partido

    constructor(nombre:String, dni:String, edad:number, haVotado:boolean, partido:Partido){
        super(nombre, dni, edad, haVotado)
        this.partido=partido
    }

    mostar():String{
        var texto:String
        var valor

        texto=this.nombre+"("+this.partido+")"

        return texto
    }
}