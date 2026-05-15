/*
  Crie uma classe que possua dois métodos: um para realizar pagamento e outro para consultar o ultimo comprovante. 
  Pagamentos serão armazenados como objetos JS dentro de um vetor de pagamentos. 
  Cada pagamentos terá as propriedades: Código de Barras, Empresa e Valor. 
  Quando um paguamento for realizado e o valor for maior que 100,00, o pagamentos tbm terá a propriedade 
  categoria como 'cara', caso contrario a propriedade categoria ficará como 'padrão'. 
  O método de consultar trará apenas o ultimo pagamento.
  
  ex:
  const servicoDePagamento = new ServicoDePagamento();
  servicoDePagamento.pagar('0986-7865-8988', 'Samar', 156,87);
  console.log(servicoDePagamento.consultaUltimoPagamento())

  {
    codigoBarra: '0986-7865-8988',
    empresa: 'Samar',
    valor: 156,87
    categoria: 'cara'
  }
  

  A entrega deve ser realizada via github e o repositório deve ter a classe a pasta src e os testes dos métodos
  dessa classe dentro da pasta trest usand mocha e node assert
*/

export default class ServicoDePagamentos {
  #pagamentos;

  constructor() {
    this.#pagamentos = [];
  }

  pagar(pgtCodigoDeBarra, pgtEmpresa, pgtValor) {
    let categoria = "padrao";

    if (Number(pgtValor) > 100) {
      categoria = "cara";
    }

    this.#pagamentos.push({
      codigoDeBarra: pgtCodigoDeBarra,
      empresa: pgtEmpresa,
      valor: pgtValor,
      categoria,
    });
  }

  consultar() {
    return this.#pagamentos.at(-1);
  }

  consultarTodas() {
    return this.#pagamentos;
  }
}
