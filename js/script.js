$(document).ready(function () {

  // 2. Projetos
$(document).ready(function () {
  const projetos = $('#projetos-container .project-card').toArray();
  const container = $('#projetos-container');
  container.empty(); // limpa o container original

  const projetosPorLinha = 6;

  // Cria uma nova linha a cada 6 projetos
  for (let i = 0; i < projetos.length; i += projetosPorLinha) {
    const linha = $('<div class="carousel-row"></div>');
    $(projetos.slice(i, i + projetosPorLinha)).appendTo(linha);
    container.append(linha);
  }

  // Filtro de categorias (mantém o mesmo comportamento)
  $('.filter-btn').on('click', function () {
    const categoria = $(this).data('categoria');

    if (categoria === 'todos') {
      $('.project-card').fadeIn();
    } else {
      $('.project-card').hide();
      $('.' + categoria).fadeIn();
    }
  });
});


  // 4. Carrossel com Scroll Suave
  const carrossel = $('.carousel');
  carrossel.on('wheel', function (e) {
    e.preventDefault();
    this.scrollBy({
      left: e.originalEvent.deltaY < 0 ? -100 : 100,
      behavior: 'smooth'
    });
  });


  // 5. Animações de entrada

  $(document).on('pageshow', '#projetos', function () {
    $('.project-card').each(function (i, el) {
      $(el).addClass('fade-in');
    });
  });
});

$(document).ready(function () {
  // ========= Efeito de surgimento ao rolar =========
  const fadeSections = document.querySelectorAll('.fade-section');

  function revealOnScroll() {
    fadeSections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        section.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // chama ao carregar

  // ========= Filtro de projetos (mantido) =========
  $('.filter-btn').on('click', function () {
    const categoria = $(this).data('categoria');
    if (categoria === 'todos') {
      $('.project-card').fadeIn();
    } else {
      $('.project-card').hide();
      $('.' + categoria).fadeIn();
    }
  });
});


