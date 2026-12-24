$(document).ready(function () {
    let toggleCheckedAnterior = null;
    let imprimindo = false;

    const stylePrint = document.createElement('style');
    stylePrint.textContent = `
        .print-span-temp { display: none; }
        @media print {
            .opcoes-cabecalho, hr {
                display: none !important;
            }
            .print-input-hidden {
                display: none !important;
            }
            .print-span-temp {
                display: inline !important;
                font-size: 10px !important;
                line-height: 1.2 !important;
            }
            #s28, #s28 table, #s28 th, #s28 td {
                font-size: 10px !important;
                line-height: 1.2 !important;
            }
        }
    `;
    document.head.appendChild(stylePrint);

    function prepararImpressao() {
        if (imprimindo) return;
        imprimindo = true;

        const $toggle = $('#toggle-reduzir-tabela');
        if ($toggle.length) {
            toggleCheckedAnterior = $toggle.prop('checked');
            $toggle.prop('checked', false).trigger('change');
        }

        const $divPai = $('#s28').parent();
        if ($divPai.hasClass('container')) {
            $divPai.data('printHadContainer', true).removeClass('container');
        }

        $('#s28 .print-span-temp').remove();
        $('#s28 input[type="number"]').each(function () {
            const val = $(this).val();
            const span = $('<span class="print-span-temp"></span>').text(val !== '' ? val : '0');
            $(this).addClass('print-input-hidden').after(span);
        });

        $('#mes-print').removeClass('d-none');
    }

    function restaurarImpressao() {
        if (!imprimindo) return;

        const $divPai = $('#s28').parent();
        if ($divPai.data('printHadContainer')) {
            $divPai.addClass('container').removeData('printHadContainer');
        }

        $('#s28 .print-span-temp').remove();
        $('#s28 .print-input-hidden').removeClass('print-input-hidden');

        const $toggle = $('#toggle-reduzir-tabela');
        if ($toggle.length && toggleCheckedAnterior !== null) {
            $toggle.prop('checked', toggleCheckedAnterior).trigger('change');
        }

        toggleCheckedAnterior = null;
        imprimindo = false;
        $('#mes-print').addClass('d-none');
    }

    $('#imprimir').on('click', function () {
        prepararImpressao();
        window.print();
    });

    window.addEventListener('beforeprint', prepararImpressao);
    window.addEventListener('afterprint', restaurarImpressao);
});
