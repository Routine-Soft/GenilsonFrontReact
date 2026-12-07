// Ordem das alternativas da prova, usada na tela do aluno e no gabarito do painel.
// A ordem é fixa: a certa fica na letra escolhida no painel e as erradas ocupam as outras.

export const LETRAS_DA_PROVA = ['A', 'B', 'C'];

// Provas antigas não têm a letra gravada: nelas a certa continua em C
export const letraEscolhida = (letra) => (LETRAS_DA_PROVA.includes(letra) ? letra : 'C');

// Alternativa vazia não aparece
export function ordenarAlternativas(erradas, certa, letra) {
    const lista = erradas.filter((o) => o.texto);
    if (certa.texto) lista.splice(LETRAS_DA_PROVA.indexOf(letraEscolhida(letra)), 0, certa);
    return lista;
}
