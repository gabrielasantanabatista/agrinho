/**
 * EcoVida - Simulador de Sustentabilidade
 * Projeto Agrinho - Educação Ambiental
 * Versão Corrigida - Cálculo Funcional
 */

// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // Elementos DOM
    const form = document.getElementById('sustainabilityForm');
    const quizSection = document.getElementById('quizSection');
    const resultSection = document.getElementById('resultSection');
    const resultContent = document.getElementById('resultContent');
    const resetBtn = document.getElementById('resetBtn');
    const backToQuizBtn = document.getElementById('backToQuiz');

    /**
     * Calcula o nível de sustentabilidade baseado nas respostas
     * @param {Object} respostas - Objeto com os valores selecionados
     * @returns {Object} Pontuação total, classificação e dica
     */
    function calcularSustentabilidade(respostas) {
        let totalPontos = 0;
        
        // Soma todos os valores das respostas
        for (let key in respostas) {
            totalPontos += parseInt(respostas[key], 10);
        }

        let classificacao = '';
        let nivel = '';
        let dica = '';
        let cor = '';

        if (totalPontos <= 35) {
            classificacao = 'Excelente';
            nivel = 'excelente';
            cor = '#2d8a22';
            dica = 'Parabens! Voce possui habitos sustentaveis exemplares. Continue sendo um agente de transformacao ambiental. Desafio extra: compartilhe suas praticas com amigos e familiares, e considere implementar compostagem domestica ou energia solar.';
        } 
        else if (totalPontos <= 60) {
            classificacao = 'Bom';
            nivel = 'bom';
            cor = '#5a9e4a';
            dica = 'Voce esta no caminho certo! Seus habitos ja fazem diferenca. Para melhorar ainda mais: reduza o consumo de plastico descartavel, opte por produtos reutilizaveis e diminua o tempo do banho em 2 minutos.';
        } 
        else if (totalPontos <= 90) {
            classificacao = 'Regular';
            nivel = 'regular';
            cor = '#e69b2e';
            dica = 'Seu estilo de vida tem impacto ambiental significativo. Mudancas simples podem transformar sua rotina: prefira transporte publico ou bicicleta, desligue aparelhos da tomada e planeje suas refeicoes para evitar desperdicio.';
        } 
        else {
            classificacao = 'Critico';
            nivel = 'critico';
            cor = '#e74c3c';
            dica = 'Sua pegada ambiental esta muito alta. E urgente repensar habitos! Comece hoje: reduza o consumo de agua, recicle seu lixo, economize energia e evite desperdicio de alimentos. Pequenas atitudes geram grande impacto positivo.';
        }

        return { totalPontos, classificacao, nivel, dica, cor };
    }

    /**
     * Coleta as respostas selecionadas no formulário
     * @returns {Object|null} Objeto com respostas ou null se incompleto
     */
    function coletarRespostas() {
        const transporte = document.querySelector('input[name="transporte"]:checked');
        const agua = document.querySelector('input[name="agua"]:checked');
        const alimentos = document.querySelector('input[name="alimentos"]:checked');
        const energia = document.querySelector('input[name="energia"]:checked');
        const reciclagem = document.querySelector('input[name="reciclagem"]:checked');

        console.log('Transporte:', transporte ? transporte.value : 'nao selecionado');
        console.log('Agua:', agua ? agua.value : 'nao selecionado');
        console.log('Alimentos:', alimentos ? alimentos.value : 'nao selecionado');
        console.log('Energia:', energia ? energia.value : 'nao selecionado');
        console.log('Reciclagem:', reciclagem ? reciclagem.value : 'nao selecionado');

        if (!transporte || !agua || !alimentos || !energia || !reciclagem) {
            return null;
        }

        return {
            transporte: transporte.value,
            agua: agua.value,
            alimentos: alimentos.value,
            energia: energia.value,
            reciclagem: reciclagem.value
        };
    }

    /**
     * Exibe mensagem temporária acessível
     * @param {string} mensagem - Texto da mensagem
     * @param {string} tipo - Tipo da mensagem (error, success)
     */
    function mostrarMensagem(mensagem, tipo = 'error') {
        const alertDiv = document.createElement('div');
        alertDiv.setAttribute('role', 'alert');
        
        const icon = tipo === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle';
        alertDiv.innerHTML = '<i class="fas ' + icon + '"></i><span>' + mensagem + '</span>';
        
        alertDiv.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background-color:' + (tipo === 'error' ? '#c0392b' : '#2d6a27') + ';color:white;padding:12px 24px;border-radius:48px;font-weight:500;z-index:9999;font-size:0.875rem;box-shadow:0 8px 20px rgba(0,0,0,0.2);display:flex;align-items:center;gap:10px;font-family:Inter,sans-serif;max-width:90%;text-align:center;';
        
        document.body.appendChild(alertDiv);
        
        setTimeout(function() {
            alertDiv.style.opacity = '0';
            alertDiv.style.transition = 'opacity 0.3s ease';
            setTimeout(function() { if(alertDiv && alertDiv.remove) alertDiv.remove(); }, 300);
        }, 4000);
    }

    /**
     * Renderiza o resultado na tela
     */
    function mostrarResultado() {
        var respostas = coletarRespostas();
        
        if (!respostas) {
            mostrarMensagem('Por favor, responda todas as perguntas para completar a avaliacao.', 'error');
            return false;
        }

        var resultado = calcularSustentabilidade(respostas);
        var totalPontos = resultado.totalPontos;
        var classificacao = resultado.classificacao;
        var nivel = resultado.nivel;
        var dica = resultado.dica;
        var cor = resultado.cor;
        
        var iconeNivel = '';
        if (nivel === 'excelente') {
            iconeNivel = 'fa-star';
        } else if (nivel === 'bom') {
            iconeNivel = 'fa-thumbs-up';
        } else if (nivel === 'regular') {
            iconeNivel = 'fa-chart-line';
        } else {
            iconeNivel = 'fa-exclamation-triangle';
        }
        
        var resultadoHTML = '<div class="result-stats">' +
            '<div class="level-badge" style="background: #e8f5e3; color: ' + cor + '; border-left: 4px solid ' + cor + '; padding: 1rem 1.5rem; border-radius: 16px; margin: 1rem 0; display: flex; align-items: center; gap: 0.75rem; font-size: 1.25rem; font-weight: 700;">' +
            '<i class="fas ' + iconeNivel + '" style="color: ' + cor + ';"></i>' +
            'Nivel ' + classificacao + ' - ' + totalPontos + ' pontos' +
            '</div>' +
            '<div class="score-detail" style="background: #f8faf6; padding: 1rem 1.5rem; border-radius: 12px; margin: 1rem 0;">' +
            '<strong><i class="fas fa-chart-simple"></i> Pontuacao total:</strong> ' + totalPontos + ' pontos' +
            '<small style="display: block; color: #5a6e55; font-size: 0.8125rem; margin-top: 0.25rem;">Quanto menor a pontuacao (0-150), melhor sua classificacao</small>' +
            '</div>' +
            '<div class="feedback-text" style="background: #f3f7ef; padding: 1.25rem; border-radius: 12px; margin: 1rem 0; line-height: 1.6;">' +
            '<strong><i class="fas fa-lightbulb"></i> Avaliacao e recomendacoes:</strong>' +
            '<p style="margin-top: 0.5rem;">' + dica + '</p>' +
            '</div>' +
            '<div class="suggestion-box" style="margin-top: 1.5rem; padding-top: 1rem; border-top: 2px solid #d4e0cc;">' +
            '<p style="display: flex; align-items: center; gap: 0.5rem; justify-content: center; flex-wrap: wrap; font-size: 0.875rem; color: #5a6e55;"><i class="fas fa-graduation-cap"></i> <strong>Desafio Agrinho 2026:</strong> Compartilhe este resultado com sua turma e desenvolva um projeto de sustentabilidade na escola. Juntos construimos um futuro melhor!</p>' +
            '</div>' +
            '</div>';

        resultContent.innerHTML = resultadoHTML;
        
        quizSection.style.display = 'none';
        resultSection.style.display = 'block';
        
        // Scroll suave para o resultado
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        console.log('Resultado calculado com sucesso! Pontos:', totalPontos, 'Classificacao:', classificacao);
        return true;
    }

    /**
     * Reseta o formulário e retorna à tela inicial
     */
    function resetarSimulacao() {
        // Limpa todos os radios do formulário
        const allRadios = document.querySelectorAll('input[type="radio"]');
        allRadios.forEach(function(radio) {
            radio.checked = false;
        });
        
        quizSection.style.display = 'block';
        resultSection.style.display = 'none';
        
        // Scroll para o topo do quiz
        quizSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        mostrarMensagem('Avaliacao reiniciada. Responda as perguntas para gerar um novo relatorio.', 'success');
    }

    /**
     * Verifica se o evento está configurado corretamente
     */
    function init() {
        console.log('EcoVida - Simulador de Sustentabilidade | Projeto Agrinho');
        console.log('JavaScript carregado e pronto para uso');
        
        if (form) {
            console.log('Formulario encontrado:', form.id);
        } else {
            console.error('Formulario nao encontrado!');
        }
    }

    // Event Listeners
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Formulario submetido');
            mostrarResultado();
        });
    } else {
        console.error('Elemento do formulario nao encontrado! Verifique o ID "sustainabilityForm"');
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', resetarSimulacao);
        console.log('Botao reset configurado');
    }
    
    if (backToQuizBtn) {
        backToQuizBtn.addEventListener('click', resetarSimulacao);
        console.log('Botao backToQuiz configurado');
    }

    // Inicializa o sistema
    init();
});