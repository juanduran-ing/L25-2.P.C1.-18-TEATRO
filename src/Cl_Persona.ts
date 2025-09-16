export default class Cl_Persona {
    private _nombreFamilia: string= "";
    private _cantNinnos: number= 0;
    private _cantAdultos: number= 0;
    
    constructor(nombreFamilia: string= '', cantNinnos:number=0, cantAdultos:number=0){
        this.nombreFamilia= nombreFamilia;
        this.cantNinnos= cantNinnos;
        this.cantAdultos= cantAdultos;
    }

    set nombreFamilia(nF:string){
        this._nombreFamilia= nF;
    }
    get nombreFamilia():string {
        return this._nombreFamilia;
    }
    set cantNinnos(cN:number){
        this._cantNinnos= +cN;
    }
    get cantNinnos():number {
        return this._cantNinnos;
    }
    set cantAdultos(cA:number){
        this._cantAdultos= +cA;
    }
    get cantAdultos():number {
        return this._cantAdultos;
    }
    precioNinno():number{
        if(this._cantNinnos){
            return 5*this._cantNinnos;
     }
     else return 0}

    precioAdulto():number{
        if(this._cantAdultos){
            return 10*this._cantAdultos;
     }
     else return 0
    }
    montoPagar(): number{
        return this.precioNinno()+ this.precioAdulto();
        
    }
}