class Cliente {
    #cpf
    constructor(nome, cpf, endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    get pegarCpf() {
        return this.#cpf
    }
    get maiusculoNome() {
        return this.nome.toUpperCase()
    }
    get minusculoNome() {
        return this.nome.toLowerCase()
    }
    get maiusculoEndereco() {
        return this.endereco.toString().toUpperCase()
    }
    get minusculoEndereco() {
        return this.endereco.toString().toLowerCase()
    }
    addTelefone(telefone) {
        this.telefones.add(telefone)
    }
}

class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd
        this.numero = numero
    }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }
    get maiusculoEstado() {
        return this.estado.toUpperCase()
    }
    get minusculoEstado() {
        return this.estado.toLowerCase()
    }
    get maiusculoCidade() {
        return this.cidade.toUpperCase()
    }
    get minusculoCidade() {
        return this.cidade.toLowerCase()
    }
    get maiusculoRua() {
        return this.rua.toUpperCase()
    }
    get minusculoRua() {
        return this.rua.toLowerCase()
    }
    get Numero() {
        return this.numero
    }
    toString() {
        return `${this.rua}, ${this.numero} - ${this.cidade}/${this.estado}`
    }
}

class Empresa {
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial
        this.nomeFantasia = nomeFantasia
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
        this.endereco = endereco
    }

    get pegarCnpj() {
        return this.#cnpj
    }
    get maiusculoRazaoSocial() {
        return this.razaoSocial.toUpperCase()
    }
    get minusculoRazaoSocial() {
        return this.razaoSocial.toLowerCase()
    }
    get maiusculoNome() {
        return this.nomeFantasia.toUpperCase()
    }
    get minusculoNome() {
        return this.nomeFantasia.toLowerCase()
    }
    addCliente(cliente) {
        this.clientes.add(cliente)
    }
    addTelefone(telefone) {
        this.telefones.add(telefone)
    }
    detalhe(){
        let descricao = `Razão Social: ${this.razaoSocial}\n`
        descricao += `Nome Fantasia: ${this.nomeFantasia}\n`
        descricao += `----------------------------------------------------------\n`

        this.clientes.forEach(cliente => {
            descricao += `Nome: ${cliente.nome}\n`
            descricao += `Estado: ${cliente.endereco.estado} Cidade: ${cliente.endereco.cidade} Rua: ${cliente.endereco.rua} Número: ${cliente.endereco.numero}\n`
            cliente.telefones.forEach(telefone => {
                descricao += `DDD: ${telefone.ddd}  Número: ${telefone.numero}\n`
            })
            descricao += `----------------------------------------------------------\n`
        })

        return descricao
    }
}
export { Cliente, Telefone, Endereco, Empresa }
