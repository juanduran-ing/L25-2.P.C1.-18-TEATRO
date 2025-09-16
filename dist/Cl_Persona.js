export default class Cl_Persona {
    constructor(nombreFamilia,cantNinnos, cantAdultos){
        this.nombreFamilia= nombreFamilia;
        this.cantNinnos= cantNinnos;
        this.cantAdultos= cantAdultos;
    }

    set nombreFamilia(nF){
        this._nombreFamilia= nF;
    }
    get nombreFamilia(){
        return this._nombreFamilia;
    }
    set cantNinnos(cN){
        this._cantNinnos= +cN;
    }
    get cantNinnos(){
        return this._cantNinnos;
    }
    set cantAdultos(cA){
        this._cantAdultos= +cA;
    }
    get cantAdultos(){
        return this._cantAdultos;
    }
    precioNinno(){
        if(this._cantNinnos){
            return 5*this._cantNinnos;}
        else return 0
     }
    precioAdulto(){
       if(this._cantAdultos){
            return 10*this._cantAdultos;
     }
      else return 0
    }
    montoPagar(){
        return this.precioNinno()+this.precioAdulto();
        
    }
}