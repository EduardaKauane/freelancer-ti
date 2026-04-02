document.addEventListener('DOMContentLoaded', function () {
    const servicos = document.querySelectorAll('.servico');
    const totalEl = document.getElementById('total');

    function atualizarTotal() {
        let total = 0;
        document.querySelectorAll('.servico.selecionado .preco').forEach(function (el) {
            var valor = el.textContent.replace(/[^0-9]/g, '');
            total += parseInt(valor) || 0;
        });
        totalEl.textContent = 'R$ ' + total.toLocaleString('pt-BR');
    }

    servicos.forEach(function (servico) {
        servico.addEventListener('click', function () {
            servico.classList.toggle('selecionado');
            atualizarTotal();
        });
    });

    document.querySelectorAll('nav a').forEach(function (link) {
        link.addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                var alvo = document.querySelector(href);
                if (alvo) {
                    alvo.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});
