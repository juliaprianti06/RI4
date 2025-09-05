import {Cliente, Telefone, Endereco, Empresa} from "RI4"
let enderecoEmpresa = new Endereco("SP", "São Paulo", "Rua das Borboletas", "540")
let empresa = new Empresa("ABCD LTDA", "Mercado Online", "12345678", enderecoEmpresa)

empresa.addTelefone(new Telefone("11", "98333333"))
empresa.addTelefone(new Telefone("11", "98444444"))


let endereco1 = new Endereco("SP", "São José dos Campos", "Av. dos Narcisos", "300")
let cliente1 = new Cliente("Julia Roberta", "12 988888", endereco1)
cliente1.addTelefone(new Telefone("12", "98884444"))
cliente1.addTelefone(new Telefone("12", "98885555"))

let endereco2 = new Endereco("SP", "Jacarei", "Av. dos Papagaios", "224")
let cliente2 = new Cliente("Célia Maria", "12 9777777", endereco2)
cliente2.addTelefone(new Telefone("12", "88666656"))
cliente2.addTelefone(new Telefone("12", "55556666"))

let endereco3 = new Endereco("SP", "Taubaté", "Rua das Violetas", "300")
let cliente3 = new Cliente("Marcos Paulo", "12 97711111", endereco3)
cliente3.addTelefone(new Telefone("12", "98887777"))
cliente3.addTelefone(new Telefone("12", "98886666"))

let endereco4 = new Endereco("SP", "Pindamonhangaba", "Av. das Rosas", "450")
let cliente4 = new Cliente("Fernanda Lima", "12 97622222", endereco4)
cliente4.addTelefone(new Telefone("12", "97778888"))
cliente4.addTelefone(new Telefone("12", "97779999"))

let endereco5 = new Endereco("SP", "Caçapava", "Rua dos Girassóis", "125")
let cliente5 = new Cliente("Carlos Eduardo", "12 97533333", endereco5)
cliente5.addTelefone(new Telefone("12", "97441111"))
cliente5.addTelefone(new Telefone("12", "97442222"))

empresa.addCliente(cliente1)
empresa.addCliente(cliente2)
empresa.addCliente(cliente3)
empresa.addCliente(cliente4)
empresa.addCliente(cliente5)

console.log(empresa.detalhe())


