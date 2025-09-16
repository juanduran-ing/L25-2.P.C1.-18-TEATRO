/*En un teatro hay cierta cantidad de entradas para niños y para adultos. Las de adulto 
cuestan $10, las de niños $5. Cuando llega una familia se indica la cantidad de adultos y niños 
que asisten.
 Determinar cuánto paga cada familia, y cuánto recibe el teatro en total. 
Cuando se analizaron preliminarmente los requerimientos, se observó que habiendo 20 
entradas para niños y 10 para adultos, y procesando 
las familias Gil (con 3 niños y 2 adultos), 
Ramos (con 5 niños y 1 adulto), Pérez (con 4 adultos) 
y Carmona (con 1 adulto y 2 niños)*/

import Cl_Persona from "./Cl_Persona.js"
 import Cl_Teatro from "./Cl_Teatro.js"

 const Persona1 = new Cl_Persona("Gil",3,2);
 const Persona2= new Cl_Persona("Ramos",5,1);
 const Persona3= new Cl_Persona("Perez",0,4);
 const Persona4= new Cl_Persona("Carmona",2,1);

 const Teatro: Cl_Teatro= new Cl_Teatro(5,10);
 Teatro.procesarPersona(Persona1);
 Teatro.procesarPersona(Persona2);
 Teatro.procesarPersona(Persona3);
 Teatro.procesarPersona(Persona4);

 alert(`
    Por Persona:
    La familia ${Persona1.nombreFamilia}, Debe pagar ${Persona1.montoPagar()}$.

    La familia ${Persona2.nombreFamilia},Debe pagar ${Persona2.montoPagar()}$.

    La familia ${Persona3.nombreFamilia}, Debe pagar ${Persona3.montoPagar()}$.

    La familia ${Persona4.nombreFamilia}, Debe pagar ${Persona4.montoPagar()}$.

    Por teatro:
   El teatro recibe en total ${Teatro.totalRecibido()}$.
    `)
    let salida: HTMLElement | null = document.getElementById("salida");
    if(salida)
        salida.innerHTML=(`<br>Por Persona:
  <br>  La familia ${Persona1.nombreFamilia},
    Debe pagar ${Persona1.montoPagar()}$.

 <br>   La familia ${Persona2.nombreFamilia},
   Debe pagar ${Persona2.montoPagar()}$.

  <br>  La familia ${Persona3.nombreFamilia},
   Debe pagar ${Persona3.montoPagar()}$.

 <br>   La familia ${Persona4.nombreFamilia},
     Debe pagar ${Persona4.montoPagar()}$.

<br>    Por teatro:
  <br>   El teatro recibe en total ${Teatro.totalRecibido()}$.
    `);
    else
    console.log(`No existe el div "salida"`);