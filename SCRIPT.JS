// ==========================================
// ARQUITETURA ORIENTADA A OBJETOS (ESTRITA)
// ==========================================

// Classe Mãe Abstrata
class Voo {
    constructor(codigo) {
        if (new.target === Voo) {
            throw new Error("VIOLAÇÃO DE ARQUITETURA: Tentativa de instanciar a classe abstrata 'Voo' diretamente abortada.");
        }
        this.codigo = codigo;
    }
    calcularTaxaEmbarque() { return 50.00; }
}

// Subclasse Comercial (Polimorfismo aplicado)
class VooComercial extends Voo {
    constructor(codigo, qtdPassageiros) {
        super(codigo);
        this.qtdPassageiros = Number(qtdPassageiros);
    }
    calcularTaxaEmbarque() { return this.qtdPassageiros * 50.00; }
}

// Subclasse Carga (Polimorfismo aplicado)
class VooCarga extends Voo {
    constructor(codigo, toneladas) {
        super(codigo);
        this.toneladas = Number(toneladas);
    }
    calcularTaxaEmbarque() { return this.toneladas * 120.00; }
}

// ==========================================
// CONTROLADORES DA INTERFACE GRÁFICA (DOM)
// ==========================================
const aviao = document.getElementById('aviao');
const terminal = document.getElementById('terminal');

function logar(msg, classe = '') {
    const linha = document.createElement('div');
    if (classe) linha.className = classe;
    linha.innerHTML = `> ${msg}`;
    terminal.appendChild(linha);
    terminal.scrollTop = terminal.scrollHeight;
}

function limparLogs() { 
    terminal.innerHTML = '> Logs reiniciados.<br>'; 
}

function setPreset(tipo, cod, valor) {
    if(tipo === 'comercial') {
        document.getElementById('codComercial').value = cod;
        document.getElementById('paxComercial').value = valor;
    } else {
        document.getElementById('codCarga').value = cod;
        document.getElementById('tonCarga').value = valor;
    }
}

function dispararAnimacao(classeAnimacao, emoji) {
    aviao.className = 'aviao-container';
    aviao.innerText = emoji;
    void aviao.offsetWidth; // Força reflow no motor do navegador para resetar transições CSS
    aviao.classList.add(classeAnimacao);
}

// ==========================================
// DISPARADORES DAS REGRAS DE NEGÓCIO
// ==========================================
function operarComercial() {
    const cod = document.getElementById('codComercial').value;
    const pax = document.getElementById('paxComercial').value;

    if(!cod || pax <= 0) {
        logar("Erro: Forneça dados válidos de passageiros.", "log-erro");
        return;
    }

    // Instanciando classe filha de forma segura
    const voo = new VooComercial(cod, pax);
    
    dispararAnimacao('animar-comercial', '🛫');
    logar(`[Polimorfismo] Processando aeronave Comercial: ${voo.codigo}`, "log-info");
    logar(`Sucesso: Cobrança gerada para ${voo.qtdPassageiros} passageiros.`, "log-sucesso");
    logar(`Taxa Final: R$ ${voo.calcularTaxaEmbarque().toLocaleString('pt-BR', {minimumFractionDigits: 2})}`, "log-sucesso");
    logar('--------------------------------------------------');
}

function operarCarga() {
    const cod = document.getElementById('codCarga').value;
    const ton = document.getElementById('tonCarga').value;

    if(!cod || ton <= 0) {
        logar("Erro: Forneça dados válidos de peso/toneladas.", "log-erro");
        return;
    }

    // Instanciando classe filha de forma segura
    const voo = new VooCarga(cod, ton);

    dispararAnimacao('animar-carga', '🛬');
    logar(`[Polimorfismo] Processando aeronave de Carga: ${voo.codigo}`, "log-info");
    logar(`Sucesso: Peso verificado de ${voo.toneladas} Toneladas.`, "log-sucesso");
    logar(`Taxa Final: R$ ${voo.calcularTaxaEmbarque().toLocaleString('pt-BR', {minimumFractionDigits: 2})}`, "log-sucesso");
    logar('--------------------------------------------------');
}

function operarFantasma() {
    dispararAnimacao('animar-fantasma', '👻');
    logar("[Auditoria] Tentativa crítica: Executando \`new Voo('GEN-000')\`...", "log-info");

    setTimeout(() => {
        try {
            // O gatilho interno do constructor vai barrar essa linha
            let vooInvalido = new Voo("GEN-000");
            logar(`Erro grave: O sistema permitiu criar a taxa residual de R$ ${vooInvalido.calcularTaxaEmbarque()}`, "log-sucesso");
        } catch (erro) {
            // Tratamento antifraude engatado
            logar(`BLOQUEIO DE SEGURANÇA: ${erro.message}`, "log-erro");
            logar(`Status: Sistema intacto. Injeção de dados corrompidos prevenida.`, "log-erro");
        }
        logar('--------------------------------------------------');
    }, 300);
}