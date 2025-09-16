export default class Cl_Teatro{
    constructor(entradaNinno,entradaAdulto){
        this.entradaNinno= entradaNinno;
        this.entradaAdulto= entradaAdulto;
        this.acMontoPag= 0;
    }
    set entradaNinno(eN){
        this._entradaNinno= +eN;
    }
    get entradaNinno(){
        return this._entradaNinno;
    }
    set entradaAdulto(eA){
        this._entradaAdulto= +eA;
    }
    get entradaAdulto(){
        return this._entradaAdulto;
    }
    procesarPersona(Persona){
        this.acMontoPag+= Persona.montoPagar()
    }

    totalRecibido(){
        return this.acMontoPag;
    }
}