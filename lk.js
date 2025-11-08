// 1.uzdevums
// Izveidojiet primitīvu HTML un JS aplikāciju, kas lietotājam ļauj aprēķināt rīņķa līnijas garumu vai laukumu pēc lietotāja ievadītā riņķa rādiusa.
// !! Izmantojiet tikai devdocs.io !!
// devdocs.io nepieciešams iepējot (enable) sadaļu "Web APIs", jo ar Javascript sadaļu vien nepietiks.
// Atslēgas vārdi: document, addEventListener, value, getElementById, innerHTML

// 2.uzdevums
// Izveidojiet primitīvu HTML un JS kalkulātora aplikāciju, kas lietotājam ļauj saskaitīt un atņemt divus skaitļus


const PI = 3.14;
const calcbutton = document.getElementById("button");
const inputfield = document.getElementById("input-field");
const resultContainer = document.getElementById("result-container");
calcbutton.addEventListener ("click", lsitenerfunction);
    function listenerfunction(){
    // console.log(inputfield.value);
    let radius = inputfield.value;
    let area = PI * inputfield.value * radius
    let circleFerence = 2 * PI * radius
    resultContainer.innerHTML =`<p> Riņķa laukums ir: ${area} </p>
    <p> Riņķa līnijas garums ir: ${circleFerence} </p>`

    }

