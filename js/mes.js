var meses = [ '',
    'Janeiro', 'Fevereiro', 'Março', 'Abril',
    'Maio', 'Junho', 'Julho', 'Agosto',
    'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

preencherSelectMes = () => {
    let data = new Date();

    opcoesSelect = '';
    for(let i = 0; i < 6; i++) {
        let dataProcessando = new Date(data);
        dataProcessando.setMonth(data.getMonth() - i);

        let mesAtual = new Date(dataProcessando).getMonth() + 1;
        let anoAtual = new Date(dataProcessando).getFullYear();

        opcoesSelect += `<option value="${anoAtual}-${mesAtual}">${meses[mesAtual]}/${anoAtual}</option>`;
    }

    $('#select-mes').append(opcoesSelect);
}