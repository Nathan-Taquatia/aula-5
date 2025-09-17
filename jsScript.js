

let compra = 100;
const convenio = false;
const cartao = false;

function calcularValorCompra(compra, convenio, cartao){

    if (convenio == true && cartao == true){
         let descontoCon= compra-(  compra *0.15);
        console.log('Convenio e cartão identificado desconto de 15% aplicado')
        console.log('Desconto aplicado valor final é: '+descontoCon);
        return descontoCon;

    }else if(convenio == true || cartao == true){
            let descontoParc = compra -(compra * 0.10);
            console.log('Convenio ou cartão identificado desconto de 10% aplicado')
            console.log('Valor final é: '+descontoParc);
            return descontoParc;
    }
    console.log('Nenhum desconto disponível, valor da compra é: '+compra)
    return compra;

}
calcularValorCompra(100, true,true);