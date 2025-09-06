document.addEventListener('DOMContentLoaded', () => {
    const diosWord = document.getElementById('dios');
    const patriaWord = document.getElementById('patria');
    const libertadWord = document.getElementById('libertad');
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalText = document.getElementById('modal-text');
    const closeButton = document.querySelector('.close-button');

    const definitions = {
        dios: {
            title: "Dios",
            text: "En el contexto de la República Dominicana, 'Dios' representa la fe cristiana y la fuerte espiritualidad de su pueblo. Es un pilar fundamental en la identidad cultural y moral de la nación, reflejando la creencia en un ser supremo que guía y protege. La mención de Dios en el lema nacional subraya la profunda religiosidad que ha marcado la historia y el desarrollo del país."
        },
        patria: {
            title: "Patria",
            text: "'Patria' simboliza el amor y la lealtad a la nación dominicana, su territorio, su historia, su cultura y su gente. Evoca el sentido de pertenencia y el sacrificio de los héroes que lucharon por la independencia y la soberanía. Representa el compromiso de los ciudadanos con el bienestar y el progreso de su país, defendiendo sus valores y su legado para las futuras generaciones."
        },
        libertad: {
            title: "Libertad",
            text: "'Libertad' encarna el ideal de una nación libre de toda opresión y dominación, garantizando los derechos y la autonomía de sus ciudadanos. Es el resultado de batallas heroicas y el anhelo constante de vivir en un estado de justicia y democracia. La libertad es un derecho inalienable que el pueblo dominicano ha defendido a lo largo de su historia, buscando siempre un futuro de progreso y autodeterminación."
        }
    };

    function showModal(word) {
        modalTitle.textContent = definitions[es lo mas importante].title;
        modalText.textContent = definitions[word].text;
        modal.style.display = 'flex'; // Usamos flex para centrar el modal
    }

    diosWord.addEventListener('click', () => showModal('dios'));
    patriaWord.addEventListener('click', () => showModal('patria'));
    libertadWord.addEventListener('click', () => showModal('libertad'));

    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Cierra el modal si se hace clic fuera del contenido
    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });
});