var grupos = [
    {id: 1, nome: 'Bíblias'},
    {id: 2, nome: 'Livros'},
    {id: 3, nome: 'Brochuras e livretos'},
    {id: 4, nome: 'Folhetos e convites (1 maço de 2,5 cm = 300)'},
    {id: 5, nome: 'Cartões de visita'},
    {id: 6, nome: 'Revistas para o público'},
    {id: 7, nome: 'Outros'}
];

var itens = [
    // Bíblias
    {id: 5140, grupoId: 1, nome: 'Tradução do Novo Mundo', sigla: 'nwt', mostraId: true, externo: false},
    {id: 5142, grupoId: 1, nome: 'Tradução do Novo Mundo (tamanho pequeno)', sigla: 'nwtpkt', mostraId: true, externo: false},
    {id: 10000, grupoId: 1, nome: 'Outras Bíblias', sigla: '', mostraId: false, externo: false},

    // Livros
    {id: 5414, grupoId: 2, nome: 'Beneficie-se', sigla: 'be', mostraId: true, externo: false},
    {id: 5340, grupoId: 2, nome: 'Entenda a Bíblia', sigla: 'bhs', mostraId: true, externo: false},
    {id: 5416, grupoId: 2, nome: 'Testemunho Cabal', sigla: 'bt', mostraId: true, externo: false},
    {id: 5231, grupoId: 2, nome: '‘Meu Seguidor’', sigla: 'cf', mostraId: true, externo: false},
    {id: 5331, grupoId: 2, nome: 'Achegue-se', sigla: 'cl', mostraId: true, externo: false},
    {id: 5419, grupoId: 2, nome: 'Imite', sigla: 'ia', mostraId: true, externo: false},
    {id: 5425, grupoId: 2, nome: 'Jesus — O Caminho', sigla: 'jy', mostraId: true, externo: false},
    {id: 5422, grupoId: 2, nome: 'O Reino de Deus já Governa!', sigla: 'kr', mostraId: true, externo: false},
    {id: 5427, grupoId: 2, nome: 'Histórias da Bíblia', sigla: 'lfb', mostraId: true, externo: false},
    {id: 5445, grupoId: 2, nome: 'Seja Feliz para Sempre! (livro)*', sigla: 'lff', mostraId: true, externo: false},
    {id: 5415, grupoId: 2, nome: 'Instrutor', sigla: 'lr', mostraId: true, externo: false},
    {id: 5343, grupoId: 2, nome: 'Continue', sigla: 'lvs', mostraId: true, externo: false},
    {id: 5332, grupoId: 2, nome: 'Organizados', sigla: 'od', mostraId: true, externo: false},
    {id: 5435, grupoId: 2, nome: 'Adoração Pura', sigla: 'rr', mostraId: true, externo: false},
    {id: 5440, grupoId: 2, nome: 'Princípios Bíblicos para a Vida Cristã', sigla: 'scl', mostraId: true, externo: false},
    {id: 5341, grupoId: 2, nome: 'Cante de Coração', sigla: 'sjj', mostraId: true, externo: false},
    {id: 5441, grupoId: 2, nome: 'Cante de Coração (tamanho grande)', sigla: 'sjjls', mostraId: true, externo: false},
    {id: 5442, grupoId: 2, nome: 'Cante de Coração — Apenas Letras', sigla: 'sjjyls', mostraId: true, externo: false},
    {id: 5446, grupoId: 2, nome: 'Coragem', sigla: 'wcg', mostraId: true, externo: false},
    {id: 5339, grupoId: 2, nome: 'Jovens Perguntam, Volume 1', sigla: 'yp1', mostraId: true, externo: false},
    {id: 5336, grupoId: 2, nome: 'Jovens Perguntam, Volume 2', sigla: 'yp2', mostraId: true, externo: false},
    {id: 10001, grupoId: 2, nome: 'Outors livros', sigla: '', mostraId: false, externo: false},

    // Brochuras e livretos
    {id: 6618, grupoId: 3, nome: 'Leitura e Escrita', sigla: 'ay', mostraId: true, externo: false},
    {id: 6659, grupoId: 3, nome: 'Boas Notícias', sigla: 'fg', mostraId: true, externo: false},
    {id: 6665, grupoId: 3, nome: 'Família', sigla: 'hf', mostraId: true, externo: false},
    {id: 6662, grupoId: 3, nome: 'Vida Feliz', sigla: 'hl', mostraId: true, externo: false},
    {id: 6647, grupoId: 3, nome: 'Vida Satisfatória', sigla: 'la', mostraId: true, externo: false},
    {id: 6654, grupoId: 3, nome: 'A Vida — Teve um Criador?', sigla: 'lc', mostraId: true, externo: false},
    {id: 6658, grupoId: 3, nome: 'Escute a Deus', sigla: 'ld', mostraId: true, externo: false},
    {id: 6655, grupoId: 3, nome: 'Origem da Vida', sigla: 'lf', mostraId: true, externo: false},
    {id: 65445, grupoId: 3, nome: 'Seja Feliz para Sempre! (brochura)*', sigla: 'lffi', mostraId: true, externo: false},
    {id: 6657, grupoId: 3, nome: 'Escute e Viva*', sigla: 'll', mostraId: true, externo: false},
    {id: 6669, grupoId: 3, nome: 'Ame as Pessoas', sigla: 'lmd', mostraId: true, externo: false},
    {id: 6663, grupoId: 3, nome: 'Minhas Lições da Bíblia', sigla: 'mb', mostraId: true, externo: false},
    {id: 6648, grupoId: 3, nome: 'Caminho para a Vida', sigla: 'ol', mostraId: true, externo: false},
    {id: 6639, grupoId: 3, nome: 'Verdadeira Paz e Felicidade', sigla: 'pc', mostraId: true, externo: false},
    {id: 6653, grupoId: 3, nome: 'Caminho', sigla: 'ph', mostraId: true, externo: false},
    {id: 6671, grupoId: 3, nome: 'Volte para Jeová', sigla: 'rj', mostraId: true, externo: false},
    {id: 6656, grupoId: 3, nome: 'Verdadeira Fé', sigla: 'rk', mostraId: true, externo: false},
    {id: 6630, grupoId: 3, nome: 'Espíritos dos Mortos', sigla: 'sp', mostraId: true, externo: false},
    {id: 6667, grupoId: 3, nome: 'Melhore', sigla: 'th', mostraId: true, externo: false},
    {id: 6670, grupoId: 3, nome: 'Aprenda com a Sabedoria de Jesus', sigla: 'wfg', mostraId: true, externo: false},
    {id: 6684, grupoId: 3, nome: '10 Perguntas', sigla:'ypq', mostraId: true, externo: false},
	{id: 10002, grupoId: 3, nome: 'Outras brochuras e livretos', sigla: '', mostraId: false, externo: false},

    // Folhetos e convites
    {id: 7305, grupoId: 4, nome: 'Convite para reuniões cristãs*', sigla: 'inv', mostraId: true, externo: false},
    {id: 7130, grupoId: 4, nome: 'O Que Você Acha da Bíblia?*', sigla: 'T-30', mostraId: true, externo: false},
    {id: 7131, grupoId: 4, nome: 'O Que Você Espera do Futuro?*', sigla: 'T-31', mostraId: true, externo: false},
    {id: 7132, grupoId: 4, nome: 'Segredo para Família Feliz*', sigla: 'T-32', mostraId: true, externo: false},
    {id: 7133, grupoId: 4, nome: 'Quem Controla o Mundo?*', sigla: 'T-33', mostraId: true, externo: false},
    {id: 7134, grupoId: 4, nome: 'O Sofrimento Vai Acabar?*', sigla: 'T-34', mostraId: true, externo: false},
    {id: 7135, grupoId: 4, nome: 'Voltar a Viver*', sigla: 'T-35', mostraId: true, externo: false},
    {id: 7136, grupoId: 4, nome: 'Reino*', sigla: 'T-36', mostraId: true, externo: false},
    {id: 7137, grupoId: 4, nome: 'Respostas Importantes*', sigla: 'T-37', mostraId: true, externo: false},
    {id: 10003, grupoId: 4, nome: 'Outros folhetos e convites', sigla: '', mostraId: false, externo: false},

    // Cartões de visita
    {id: 8410, grupoId: 5, nome: 'Cartão de visita (imagem da Bíblia aberta)*', sigla: 'jwcd1', mostraId: true, externo: false},
    {id: 8524, grupoId: 5, nome: 'Cartão de visita (apenas o logo do jw.org)*', sigla: 'jwcd4', mostraId: true, externo: false},
    {id: 8569, grupoId: 5, nome: 'Cartão de visita (curso bíblico presencial)*', sigla: 'jwcd9', mostraId: true, externo: false},
    {id: 8570, grupoId: 5, nome: 'Cartão de visita (curso bíblico pela internet)*', sigla: 'jwcd10', mostraId: true, externo: false},
    {id: 10004, grupoId: 5, nome: 'Outros cartões de visita', sigla: '', mostraId: false, externo: false},

    // Revistas para o público
    {id: 10005, grupoId: 6, nome: 'Despertai! N.º 1 2018*', sigla: 'g18.1', mostraId: false, externo: false},
    {id: 10006, grupoId: 6, nome: 'Despertai! N.º 2 2018*', sigla: 'g18.2', mostraId: false, externo: false},
    {id: 10007, grupoId: 6, nome: 'Despertai! N.º 3 2018*', sigla: 'g18.3', mostraId: false, externo: false},
    {id: 10008, grupoId: 6, nome: 'Despertai! N.º 1 2019*', sigla: 'g19.1', mostraId: false, externo: false},
    {id: 10009, grupoId: 6, nome: 'Despertai! N.º 2 2019*', sigla: 'g19.2', mostraId: false, externo: false},
    {id: 10010, grupoId: 6, nome: 'Despertai! N.º 3 2019*', sigla: 'g19.3', mostraId: false, externo: false},
    {id: 10011, grupoId: 6, nome: 'Despertai! N.º 1 2020*', sigla: 'g20.1', mostraId: false, externo: false},
    {id: 10012, grupoId: 6, nome: 'Despertai! N.º 2 2020*', sigla: 'g20.2', mostraId: false, externo: false},
    {id: 10013, grupoId: 6, nome: 'Despertai! N.º 3 2020*', sigla: 'g20.3', mostraId: false, externo: false},
    {id: 10014, grupoId: 6, nome: 'Despertai! N.º 1 2021*', sigla: 'g21.1', mostraId: false, externo: false},
    {id: 10015, grupoId: 6, nome: 'Despertai! N.º 2 2021*', sigla: 'g21.2', mostraId: false, externo: false},
    {id: 10016, grupoId: 6, nome: 'Despertai! N.º 3 2021*', sigla: 'g21.3', mostraId: false, externo: false},
    {id: 10017, grupoId: 6, nome: 'Despertai! N.º 1 2022*', sigla: 'g22.1', mostraId: false, externo: false},
    {id: 10018, grupoId: 6, nome: 'Despertai! N.º 1 2023*', sigla: 'g23.1', mostraId: false, externo: false},
    {id: 10019, grupoId: 6, nome: 'Despertai! N.º 1 2024*', sigla: 'g24.1', mostraId: false, externo: false},
    {id: 10020, grupoId: 6, nome: 'Despertai! N.º 1 2025*', sigla: 'g25.1', mostraId: false, externo: false},
    {id: 10021, grupoId: 6, nome: 'Sentinela N.º 1 2018*', sigla: 'wp18.1', mostraId: false, externo: false},
    {id: 10022, grupoId: 6, nome: 'Sentinela N.º 2 2018*', sigla: 'wp18.2', mostraId: false, externo: false},
    {id: 10023, grupoId: 6, nome: 'Sentinela N.º 3 2018*', sigla: 'wp18.3', mostraId: false, externo: false},
    {id: 10024, grupoId: 6, nome: 'Sentinela N.º 1 2019*', sigla: 'wp19.1', mostraId: false, externo: false},
    {id: 10025, grupoId: 6, nome: 'Sentinela N.º 2 2019*', sigla: 'wp19.2', mostraId: false, externo: false},
    {id: 10026, grupoId: 6, nome: 'Sentinela N.º 3 2019*', sigla: 'wp19.3', mostraId: false, externo: false},
    {id: 10027, grupoId: 6, nome: 'Sentinela N.º 1 2020*', sigla: 'wp20.1', mostraId: false, externo: false},
    {id: 10028, grupoId: 6, nome: 'Sentinela N.º 2 2020*', sigla: 'wp20.2', mostraId: false, externo: false},
    {id: 10029, grupoId: 6, nome: 'Sentinela N.º 3 2020*', sigla: 'wp20.3', mostraId: false, externo: false},
    {id: 10030, grupoId: 6, nome: 'Sentinela N.º 1 2021*', sigla: 'wp21.1', mostraId: false, externo: false},
    {id: 10031, grupoId: 6, nome: 'Sentinela N.º 2 2021*', sigla: 'wp21.2', mostraId: false, externo: false},
    {id: 10032, grupoId: 6, nome: 'Sentinela N.º 3 2021*', sigla: 'wp21.3', mostraId: false, externo: false},
    {id: 10033, grupoId: 6, nome: 'Sentinela N.º 1 2022*', sigla: 'wp22.1', mostraId: false, externo: false},
    {id: 10034, grupoId: 6, nome: 'Sentinela N.º 1 2023*', sigla: 'wp23.1', mostraId: false, externo: false},
    {id: 10035, grupoId: 6, nome: 'Sentinela N.º 1 2024*', sigla: 'wp24.1', mostraId: false, externo: false},
    {id: 10036, grupoId: 6, nome: 'Sentinela N.º 1 2025*', sigla: 'wp25.1', mostraId: false, externo: false},
];

// 0 - Tabela antiga (com colunas separadas para estoque anterior, recebido e estoque final)
// 1 - Tabela nova (com coluna única para informações)
var tipoRenderizacaoTabela = 0;

// 0 - Tabela abaixo de tabela
// 1 - Tabela dentro de Navbar
var tipoRenderizacaoGrupos = 0;