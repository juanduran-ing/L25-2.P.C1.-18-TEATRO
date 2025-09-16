import Cl_Persona from "./Cl_Persona.js";
export default class Cl_Teatro{
    private _entradaNinno: number= 0;
    private _entradaAdulto: number= 0;
    private acMontoPag: number= 0;

    constructor(entradaNinno:number= 0,entradaAdulto: number=0){
        this.entradaNinno= entradaNinno;
        this.entradaAdulto= entradaAdulto;
        this.acMontoPag= 0;
    }
    set entradaNinno(eN: number){
        this._entradaNinno= +eN;
    }
    get entradaNinno(): number{
        return this._entradaNinno;
    }
    set entradaAdulto(eA: number){
        this._entradaAdulto= +eA;
    }
    get entradaAdulto(): number{
        return this._entradaAdulto;
    }
    procesarPersona(Persona: Cl_Persona): void{
        this.acMontoPag+= Persona.montoPagar()
    }

    totalRecibido(): number{
        return this.acMontoPag;
    }
}