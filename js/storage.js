armazenar = () => {
    var dados = {};

    $('#s28 input[type="number"]').each(function() {
        let id = $(this).attr('id');
        let valor = $(this).val();

        dados[id] = valor;
    });

    localStorage.setItem('dados', JSON.stringify(dados));
}

carregarDados = () => {
    var dados = JSON.parse(localStorage.getItem('dados'));

    if (dados) {
        for (let id in dados) {
            $('#' + id).val(dados[id]);
        }
    }

    $('#s28 input[type="number"][id*="rec"]').each(function() {
        calcularSaida($(this));
    });
}

salvarNovaPublicacaoNoStorage = (novoItem, novoEstqAnterior, novoRec, novoEstq) => {
    let dados = JSON.parse(localStorage.getItem('dados')) || {};
    dados[`${novoItem.id}-estq-ant`] = novoEstqAnterior;
    dados[`${novoItem.id}-rec`] = novoRec;
    dados[`${novoItem.id}-estq`] = novoEstq;
    localStorage.setItem('dados', JSON.stringify(dados));

    let outrasPublicacoes = itens.filter(item => item.grupoId === 7);

    localStorage.setItem('outrasPublicacoes', JSON.stringify(outrasPublicacoes));
}

buscarDadosNoStorage = () => {
    let dados = JSON.parse(localStorage.getItem('dados')) || [];
    return dados;
}

buscarOutrasPublicacoesNoStorage = () => {
    let outrasPublicacoes = JSON.parse(localStorage.getItem('outrasPublicacoes')) || [];
    return outrasPublicacoes;
}

deletarPublicacao = (id) => {
    if (!confirm("Deseja mesmo deletar esta publicação?")) return

    itens = itens.filter(item => item.id != id);
    let outrasPublicacoes = JSON.parse(localStorage.getItem('outrasPublicacoes'));

    outrasPublicacoes = outrasPublicacoes.filter(pub => pub.id != id);

    if (outrasPublicacoes.length == 0)
        localStorage.removeItem('outrasPublicacoes');
    else
        localStorage.setItem('outrasPublicacoes', JSON.stringify(outrasPublicacoes));

    let dados = JSON.parse(localStorage.getItem('dados'));
    let dadosAtualizados = Object.fromEntries(
        Object.entries(dados).filter(([chave]) => !temNumeroExato(chave, id))
    );

    localStorage.setItem('dados', JSON.stringify(dadosAtualizados));

    renderizacaoCompleta();
}

let temNumeroExato = (chave, numero) =>
  new RegExp(`(?:^|\\D)${numero}(?:\\D|$)`).test(chave);

function lerArquivoJsonComoTexto(arquivo) {
    if (typeof arquivo.text === 'function') {
        return arquivo.text();
    }
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(reader.error || new Error('Falha ao ler arquivo.'));
        reader.readAsText(arquivo, 'utf-8');
    });
}

async function processarJsonImportado(arquivo) {
    let json = JSON.parse(await lerArquivoJsonComoTexto(arquivo));

    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(json.mes)) {
        alert('Formato de mês inválido no JSON. Esperado YYYY-MM.');
        return;
    }
    if (json.mes < mesLimiteSeisAtras()) {
        alert('Arquivo muito antigo: o mês é anterior a 6 meses atrás.');
        return;
    }

    $('#select-mes').val(json.mes);
    atualizaMesImprimir();


    if (confirm("Deseja preencher a coluna 'Estoque Anterior' com os dados da coluna 'Estoque' da importação? (Apenas reaproveitamento de estoque)")) {
        json = preencherApenasEstoqueAnterior(json);
    }

    limparStorage();
    localStorage.setItem('dados', JSON.stringify(json.dados));
    localStorage.setItem('outrasPublicacoes', JSON.stringify(json.outrasPublicacoes));
    renderizacaoCompleta();
    carregarDados();

    alert('Dados importados com sucesso!');
}

importarDados = async () => {
    try {
        const ehMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        if (!ehMobile && typeof window.showOpenFilePicker === 'function') {
            const [handle] = await window.showOpenFilePicker({
                types: [{ description: 'JSON', accept: { 'application/json': ['.json'] } }],
                multiple: false,
            });
            const arquivo = await handle.getFile();
            await processarJsonImportado(arquivo);
            return;
        }

        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json,application/json';
        input.style.position = 'fixed';
        input.style.left = '-9999px';
        document.body.appendChild(input);

        input.addEventListener('change', async () => {
            try {
                const arquivo = input.files?.[0];
                if (arquivo) {
                    await processarJsonImportado(arquivo);
                }
            } catch (erro) {
                console.error(erro);
                alert('Não foi possível importar o arquivo JSON.');
            } finally {
                input.remove();
            }
        }, { once: true });

        input.click();
    } catch (erro) {
        if (erro?.name !== 'AbortError') {
            console.error(erro);
            alert('Erro ao abrir o seletor de arquivos.');
        }
    }
};

exportarDados = async () => {
    const outrasPublicacoes = buscarOutrasPublicacoesNoStorage();
    const dados = buscarDadosNoStorage();
    const mes = $('#select-mes').val();
    const nomeArquivo = `dados-${mes}.json`;
    const conteudo = JSON.stringify({ outrasPublicacoes, dados, mes }, null, 2);

    const ehMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const arquivo = new File([conteudo], nomeArquivo, { type: 'application/json' });

    const podeShareArquivo =
        ehMobile &&
        window.isSecureContext &&
        typeof navigator !== 'undefined' &&
        typeof navigator.share === 'function' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [arquivo] });

    if (podeShareArquivo) {
        try {
            await navigator.share({ title: nomeArquivo, files: [arquivo] });
            return;
        } catch (erro) {
            if (erro?.name === 'AbortError') return;
        }
    }

    const url = URL.createObjectURL(arquivo);
    const link = document.createElement('a');
    link.href = url;
    link.download = nomeArquivo;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
};

mesLimiteSeisAtras = (base = new Date()) => {
    const data = new Date(base.getFullYear(), base.getMonth() - 5, 1);
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    return `${ano}-${mes}`;
}

resetarDados = () => {
    if(!confirm("Deseja limpar todos os dados atuais?")) return;

    limparStorage();
    renderizacaoCompleta();
}

limparStorage = () => {
    localStorage.removeItem('dados');
    localStorage.removeItem('outrasPublicacoes');
}

preencherApenasEstoqueAnterior = (json) => {
    let idsProcessados = [];

    Object.keys(json.dados).forEach(chave => {
        let id = chave.split('-')[0];
        if (idsProcessados.indexOf(id) > -1)
            return;

        json.dados[`${id}-estq-ant`] = json.dados[`${id}-estq`];
        json.dados[`${id}-estq`] = '';
        json.dados[`${id}-rec`] = '';

        idsProcessados.push(id);
    });

    return json;
}