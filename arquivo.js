function gerarNumero(){

    const min = Math.floor(document.querySelector('#minimo').value)
    const max = Math.ceil(document.querySelector('#maximo').value)

    const resultado = Math.floor(Math.random() * (max - min + 1)) + min;

    alert(resultado)

}