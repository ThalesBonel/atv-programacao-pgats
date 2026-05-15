import ServicoDePagamentos from "../src/servicoDePagamentos.js";
import assert from "node:assert";

describe("Classe de Servico de Pagamentos", async () => {
  it("Validar ultimo valor pago com sucesso", async () => {
    const servicoDePagamento = new ServicoDePagamentos();

    const codigoUltimo = "0986-7865-8988";
    const empresaUltima = "Sabesp";
    const valorUltimo = "101.00";

    await servicoDePagamento.pagar("1111-1111-1111", "Outra", "10.00");
    await servicoDePagamento.pagar(codigoUltimo, empresaUltima, valorUltimo);

    const consultarUltimoPagamento = await servicoDePagamento.consultar();

    assert.equal(consultarUltimoPagamento.codigoDeBarra, "0986-7865-8988");
    assert.equal(consultarUltimoPagamento.empresa, "Sabesp");
    assert.equal(consultarUltimoPagamento.valor, "101.00");
    assert.equal(consultarUltimoPagamento.categoria, "cara");

    //Só para confirmar que as duas estão cadastradas
    //console.log(servicoDePagamento.consultarTodas());
  });
});
