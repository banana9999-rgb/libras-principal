
const rotaBase = "https://api-libras-kappa.vercel.app";

export async function getAllPalavras() {
    let url = `${rotaBase}/v1/dicionario/palavra/`;

    try {
        let response = await fetch(url);
        if (response.ok) {
            let respostaAPI = await response.json();

            if (respostaAPI.response && respostaAPI.response.palavra) {
                if (respostaAPI.response.palavra.length > 0) {
                    return respostaAPI.response.palavra;
                } else {
                    console.warn("A API não retornou nada.");
                    return false;
                }
            }

        } else {
            console.error("Ops algo aconteceu.");
            return false;
        }
    } catch (error) {
        console.error("Ops algo aconteceu.");
        return false;
    }
}

export async function getPalavraById(id) {
    let url = `${rotaBase}/v1/dicionario/palavra/${id}`;

    try {
        let response = await fetch(url);
        if (response.ok) {
            let respostaAPI = await response.json();

            if (respostaAPI.response && respostaAPI.response.palavra) {
                if (respostaAPI.response.palavra.length > 0) {
                    return respostaAPI.response.palavra[0];
                } else {
                    console.warn("A API não retornou nada.");
                    return false;
                }
            }

        } else {
            console.error("Ops algo aconteceu.");
            return false;
        }
    } catch (error) {
        console.error("Ops algo aconteceu.");
        return false;
    }
}
export async function getPalavraByNome(nome) {
    let url = `${rotaBase}/v1/dicionario/palavra/nome?nome=${nome}`;

    try {
        let response = await fetch(url);
        if (response.ok) {
            let respostaAPI = await response.json();

            if (respostaAPI.response && respostaAPI.response.palavra) {
                if (respostaAPI.response.palavra.length > 0) {
                    return respostaAPI.response.palavra;
                } else {
                    console.warn("A API não retornou nada.");
                    return false;
                }
            }

        } else {
            console.error("Ops algo aconteceu.");
            return false;
        }
    } catch (error) {
        console.error("Ops algo aconteceu.");
        return false;
    }
}