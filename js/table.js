renderizar = () => {
    $('#s28').empty();

    itens = itens.filter(item => item.grupoId != 7);
    itens.push(...buscarOutrasPublicacoesNoStorage())

    switch(tipoRenderizacaoGrupos) {
        case 0:
            grupos.forEach(grupo => {
                renderizarTabelasPorGrupo(grupo);
            });
            break;
        case 1:
            $('#s28').append(obterAbas(grupos));
            grupos.forEach(grupo => {
                renderizarTabelasPorGrupo(grupo, true);
            });
            break;
        default:
            return;
    }
}

renderizarTabelasPorGrupo = (grupo, usaAbas = false) => {
    let itensDoGrupo = itens.filter(item => item.grupoId === grupo.id);

    if (itensDoGrupo.length === 0) {
        if (usaAbas)
            $(`#grupo-${grupo.id}`).append($('<h5>', { class: 'text-center', text: 'Nenhuma publicação encontrada' }));

        return;
    }

    let tabelaHtml = renderizarTabela(grupo);

    if (usaAbas)
        $(`#grupo-${grupo.id}`).append(tabelaHtml);
    else
        $('#s28').append(tabelaHtml);

    $(`#linhas-grupo-${grupo.id}`).append(renderizarLinhas(itensDoGrupo));
}

renderizarTabela = (grupo) => {
    switch (tipoRenderizacaoTabela) {
        case 0:
            return `
                <div class="border rounded-3 overflow-auto mt-2">
                    <table class="table table-striped mb-0">
                      <thead>
                        <tr>
                          <th scope="col">N°</th>
                          <th scope="col">${grupo.nome}</th>
                          <th class="text-center" scope="col">Sg.</th>
                          <th class="text-center" scope="col">Estq. Ant.</th>
                          <th class="text-center" scope="col">Rec.</th>
                          <th class="text-center" scope="col">Estq.</th>
                          <th class="text-center" scope="col">Saída</th>
                        </tr>
                      </thead>
                      <tbody id="linhas-grupo-${grupo.id}"></tbody>
                    </table>
                </div>
                <hr/>`;
        case 1:
            return `
                <div class="border rounded-3 overflow-auto mt-2">
                    <table class="table table-striped mb-0">
                    <thead>
                        <tr>
                        <th scope="col">N°</th>
                        <th scope="col">${grupo.nome}</th>
                        <th class="text-center" scope="col"></th>
                        <th class="text-center" scope="col">Saída</th>
                        </tr>
                    </thead>
                    <tbody id="linhas-grupo-${grupo.id}"></tbody>
                    </table>
                </div>
                <hr/>`
        default:
            return '';
    }
}

renderizarLinhas = (itensDoGrupo) => {
    let linhasDoGrupo = '';

    itensDoGrupo.forEach(item => {
        switch (tipoRenderizacaoTabela) {
            case 0:
                linhasDoGrupo += `
                    <tr>
                        <th style="width: 2%" scope="row">${item.mostraId ? item.id : ''}${item.externo ? `<a onclick="deletarPublicacao(${item.id})" class="btn btn-danger">X</a>` : ''}</th>
                        <td style="width: 40%">${item.nome}</td>
                        <td class="text-center">${item.sigla}</td>
                        <td class="text-center">${renderizarInput(`${item.id}-estq-ant`)}</td>
                        <td class="text-center">${renderizarInput(`${item.id}-rec`)}</td>
                        <td class="text-center">${renderizarInput(`${item.id}-estq`)}</td>
                        <td class="text-center"><span id="${item.id}-saida">0</span></td>
                    </tr>`;
                    break;
            case 1:
                linhasDoGrupo += `
                    <tr>
                        <th style="width: 2%" scope="row">${item.mostraId ? item.id : ''}</th>
                        <td style="width: 40%">${item.nome} (<b>${item.sigla}</b>)</td>
                        <td class="text-end">
                            <div><small>Estoque Anterior:</small> ${renderizarInput(`${item.id}-estq-ant`)}</div>
                            <div><small>Recebido:</small> ${renderizarInput(`${item.id}-rec`)}</div>
                            <div><small>Estoque:</small> ${renderizarInput(`${item.id}-estq`)}</div></td>
                        <td class="text-center"><span id="${item.id}-saida">0</span></td>
                    </tr>`;
                    break;
            default:
                return '';
        }
    });

    return linhasDoGrupo;
}

renderizarInput = (id) => `<input id="${id}" class="form-control d-inline-block text-center p-1"" type="number" placeholder="0" />`;

obterAbas = (grupos) => {
    var liGrupos = '';
    var divGrupos = '';

    grupos.forEach((grupo, index) => {
        liGrupos += `
            <li class="nav-item" role="presentation">
                <button class="nav-link${index == 0 ? ' active' : ''}" data-bs-toggle="tab" data-bs-target="#grupo-${grupo.id}" type="button" role="tab">
                <b>${grupo.nome}</b>
                </button>
            </li>`;

        divGrupos += `
            <div class="tab-pane fade show${index == 0 ? ' active' : ''}" id="grupo-${grupo.id}"" role="tabpanel"></div>`;
    });

    abasHtml = `
        <nav class="navbar navbar-expand-lg bg-light border-bottom">
            <div class="container-fluid min-w-0">
                <ul class="nav nav-tabs border-0 flex-nowrap overflow-x-auto overflow-y-hidden" role="tablist" style="scrollbar-width: thin;">
                    ${liGrupos}
                </ul>
            </div>
        </nav>
        <div class="tab-content p-3">
            ${divGrupos}
        </div>`;

    return abasHtml;
}