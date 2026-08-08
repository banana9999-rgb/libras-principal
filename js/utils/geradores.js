import { getPalavraById } from '../rotas/principal.js';

export const criar = {
    ELEMENTO: function (tipo, classes, id) {
        const elemento = document.createElement(tipo);
        if (classes) {
            for (let i = 0; i < classes.length; i++) {
                if (classes[i]) {
                    elemento.classList.add(classes[i]);
                }
            }
        }
        if (id) {
            elemento.id = id;
        }
        return elemento;
    },

    MODAL_INFO: function () {
        document.body.classList.add('travar-fundo');
        let modalExistente = document.getElementById('modalInfoApp');
        if (modalExistente) {
            modalExistente.remove();
        }
        let overlay = this.ELEMENTO('div', ['modal-overlay'], 'modalInfoApp');
        let modal = this.ELEMENTO('div', ['modal', 'vidro'], null);
        overlay.appendChild(modal);

        let header = this.ELEMENTO('div', ['modal-header'], null);
        let titulo = this.ELEMENTO('h2', [], null);
        titulo.textContent = 'Sobre o Projeto';
        let btnFechar = this.ELEMENTO('button', ['btn-fechar'], null);
        btnFechar.setAttribute('title', 'Fechar');
        let iconeFechar = this.ELEMENTO('i', ['fa-solid', 'fa-xmark'], null);
        btnFechar.appendChild(iconeFechar);
        header.appendChild(titulo);
        header.appendChild(btnFechar);
        modal.appendChild(header);

        let body = this.ELEMENTO('div', ['modal-body'], null);
        let pInfo = this.ELEMENTO('p', ['texto-creditos'], null);
        pInfo.innerHTML = `Desenvolvedor: <span>Gabriel</span><br>Versão: <span>1.0.0</span>`;
        body.appendChild(pInfo);
        modal.appendChild(body);

        let footer = this.ELEMENTO('div', ['modal-footer'], null);
        let btnOk = this.ELEMENTO('button', ['btn-primario'], null);
        btnOk.textContent = 'Fechar';
        footer.appendChild(btnOk);
        modal.appendChild(footer);

        document.body.appendChild(overlay);

        function fecharModal() {
            overlay.classList.add('oculta');
            setTimeout(() => {
                overlay.remove();
                if (!document.querySelector('.modal-overlay')) {
                    document.body.classList.remove('travar-fundo');
                }
            }, 350);
        }

        btnFechar.addEventListener('click', fecharModal);
        btnOk.addEventListener('click', fecharModal);
        overlay.addEventListener('click', function (evento) {
            if (evento.target === overlay) {
                fecharModal();
            }
        });
    }
};