$(document).ready(function() {
    preencherSelectMes();
    renderizacaoCompleta();
    atualizaMesImprimir();

    $(document).on('input', '#s28 input[type=number]', function() {
        calcularSaida($(this));
        armazenar();
    });

    $(document).on('click', '#s28 input[type=number]', function () {
        this.select();
    });

    $('#adicionar-publicacao').on('click', function() {
        $('#card-nova-publicacao').toggleClass('d-none');
    });

    $(document).on('click', '#salvar-publicacao', function() {
        let novoNome = $('#novo-nome').val().trim();
        if (!novoNome) {
            alert('O nome da publicação não pode ser vazio.');
            return;
        }

        let novoSigla = $('#novo-sigla').val().trim();
        if (!novoSigla) {
            alert('A sigla da publicação não pode ser vazia.');
            return;
        }

        let novoEstqAnterior = parseInt($('#novo-estq-anterior').val()) || 0;
        if (novoEstqAnterior < 0) {
            alert('O estoque anterior deve ser um número não negativo.');
            return;
        }

        let novoRec = parseInt($('#novo-rec').val()) || 0;
        if (novoRec < 0) {
            alert('As remessas recebidas devem ser um número não negativo.');
            return;
        }

        let novoEstq = parseInt($('#novo-estq').val()) || 0;
        if (novoEstq < 0) {
            alert('O estoque final deve ser um número não negativo.');
            return;
        }

        let novoItem = {
            id: itens[itens.length - 1].id + 1,
            grupoId: 7,
            nome: novoNome,
            sigla: novoSigla,
            mostraId: false,
            externo: true
        }
        itens.push(novoItem);

        $('#card-nova-publicacao').addClass('d-none');

        salvarNovaPublicacaoNoStorage(novoItem, novoEstqAnterior, novoRec, novoEstq);
        renderizacaoCompleta()

        $(`#${novoItem.id}-estq-ant`).val(novoEstqAnterior);
        $(`#${novoItem.id}-rec`).val(novoRec);
        $(`#${novoItem.id}-estq`).val(novoEstq);

        calcularSaida($(`#${novoItem.id}-estq`));

        alert('Nova publicação adicionada com sucesso na última tabela!');

        resetarCamposNovo();
    });

    $(document).on('change', '#toggle-reduzir-tabela', function() {
        tipoRenderizacaoTabela = $(this).prop('checked') ? 1 : 0;
        renderizacaoCompleta();
    })

     $(document).on('change', '#toggle-tabela-navbar', function() {
        tipoRenderizacaoGrupos = $(this).prop('checked') ? 1 : 0;
        renderizacaoCompleta();
    })

    $(document).on('change', '#select-mes', atualizaMesImprimir);
});

calcularSaida = (el) => {
    let id = el.attr('id').split('-')[0];
    let estqAnt = parseInt($(`#${id}-estq-ant`).val());
    let rec = parseInt($(`#${id}-rec`).val());
    let estq = parseInt($(`#${id}-estq`).val());

    let saida = estqAnt + rec - estq;
    if (Number.isNaN(saida)) {
        $(`#${id}-saida`).text(0);
        return;
    }

    if (estqAnt < 0 || rec < 0 || estq < 0) {
        alert('Valores negativos não são permitidos.');
        $(`#${id}-saida`).text(0);
        return;
    }

    if (saida < 0) {
        alert('O estoque final não pode ser maior que a soma do estoque anterior com as remessas recebidas.');
        $(`#${id}-saida`).addClass('text-danger');
    } else {
        $(`#${id}-saida`).removeClass('text-danger');
    }

    $(`#${id}-saida`).text(saida);
}

renderizacaoCompleta = () => {
    renderizar();
    carregarDados();
}

resetarCamposNovo = () => {
    $('#novo-nome').val('')
    $('#novo-sigla').val('')
    $('#novo-estq-anterior').val('')
    $('#novo-rec').val('')
    $('#novo-estq').val('')
}

atualizaMesImprimir = () => {
    let mesSelecionado = $('#select-mes').find('option:selected').text();
    $('#mes-print').text(mesSelecionado);
}