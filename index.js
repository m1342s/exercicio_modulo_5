function calculoIMC(){
    let peso=parseFloat(document.getElementById("peso").value);
    let altura=parseFloat(document.getElementById("altura").value);



    let imc=peso/(altura*altura);

    let classificacao = ""

    if (imc<18.5) {
        classificacao="Abaixo do peso ideal";
    } else if(imc >= 18.5 && imc<25) {
        classificacao="Peso ideal"
    }else if(imc >= 25 && imc<30) {
        classificacao="Sobrepeso"
    } else if(imc>=30 && imc<35)   {
        classificacao="Obesidade grau 1"
    } else if(imc>=35 && imc<40)   {
        classificacao="Obesidade grau 2"
    } else {
        classificacao="Obesidade grau 3"
    }


    document.getElementById("resultado").textContent="Seu IMC é :" + imc;
     document.getElementById("classificacao").textContent="Sua classificacao é: " + classificacao;

}