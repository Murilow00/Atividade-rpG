class Personagem {
    #hp;
    poderDeAtaque;
    nome;

    constructor(hp, poderDeAtaque, nome) {
        this.#hp = hp,
            this.poderDeAtaque = poderDeAtaque,
            this.nome = nome;
    }
    receberDano(valor) {
        this.#hp -= valor;
        if (this.#hp - valor < 0) {
            this.#hp = 0;
        }
        return `O ${this.nome} recebeu ${valor} pontos de dano e esta com ${this.#hp} de vida`;
    }
    verificarStatus() {
        console.log(`${this.nome} está vivo?`);
        return this.#hp > 0 ? "Sim" : "Não";
    }
}

const meuNovoPersonagem = new Personagem(100, 10, 'Clipador');

console.log(meuNovoPersonagem);
console.log(meuNovoPersonagem.receberDano(10));
console.log(meuNovoPersonagem.verificarStatus());

console.log("------------------------");

class Mago extends Personagem {
    constructor(poderMagico, hp, poderDeAtaque, nome) {
        super(hp, poderDeAtaque, nome),
            this.poderMagico = poderMagico;
    }

    atacar(alvo) {
        let dano = this.poderDeAtaque + (this.poderMagico * 2);

        return `O mago usa sua magia e joga uma casa encima do ${alvo}, e seu dano é ${dano}`;
    }



}

const meuNovoMago = new Mago(70, 40, 60, 'Clipador JR');
console.log(meuNovoMago);
console.log(meuNovoMago.receberDano(10));
console.log(meuNovoMago.atacar("Goblin"));
console.log(meuNovoMago.verificarStatus());
console.log("-------------------------------");

class Guerreiro extends Personagem {
    constructor(hp, poderDeAtaque, nome, forcaFisica) {
        super(hp, poderDeAtaque, nome);
        this.forcaFisica = forcaFisica;

    }
    atacar(alvo) {
        let dano = this.poderDeAtaque + this.forcaFisica;

        return `O Guerreiro usa sua espada de labubu e joga uma casa encima do ${alvo}, e seu dano é ${dano}`;
    }
}
const meuNovoGuerreiro = new Guerreiro(150, 20, 'Clipador 3.0', 35);
console.log(meuNovoGuerreiro);
console.log(meuNovoGuerreiro.atacar("Diabrete"));
console.log(meuNovoGuerreiro.receberDano(67));
console.log(meuNovoGuerreiro.verificarStatus());

console.log(" ");
console.log("--------batalha---------");
console.log("--------inicio----------");
console.log("Senhora e senhores nos encontramos hoje para ver a batalha das pessoas mais fortes da historia ");
console.log(' ');
console.log(meuNovoGuerreiro);
console.log(meuNovoMago);
console.log(meuNovoGuerreiro.atacar("Mago"))
const danoMago = this.poderDeAtaque + (this.poderMagico * 2);
const danoGuerreiro = this.poderDeAtaque + this.forcaFisica;
let vidaMago = 90
let vidaGuerreiro = 150
if (vidaGuerreiro - danoMago > 0) {
    return "O Guerreiro lutou bravamente e morre para um ataque formidavel do mago"
}

console.log(`A vida original do Guerreiro é ${vidaGuerreiro} e ele tomou ${danoMago} e acabou morrendo :)`)
