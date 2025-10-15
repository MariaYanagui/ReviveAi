// Corações (todos)
const coracoes = document.querySelectorAll(".coracao");
coracoes.forEach(coracao => {
  coracao.addEventListener("click", () => {
    coracao.classList.toggle("colorir");
  });
});

// Ícones de mensagem -> abre modal
const msgIcons = document.querySelectorAll(".msg-icon");
msgIcons.forEach(icon => {
  icon.addEventListener("click", () => {
    const postId = icon.getAttribute("data-post");
    const modal = document.getElementById("modal" + postId);
    if (modal) modal.classList.add("show");
  });
});

// Botões fechar
const closeButtons = document.querySelectorAll("[id^=close]");
closeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".modal").classList.remove("show");
  });
});


// POSTAGENS

function carregarPosts() {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  const divPosts = document.getElementById("posts");
  divPosts.innerHTML = "";

  posts.forEach(p => {
    const card = document.createElement("div");
    card.className = "post-card";
    card.innerHTML = `
      <p><strong>${p.usuario}</strong></p>
      <p>${p.relato}</p>
      <p><em>${p.local}</em></p>
      ${p.foto ? `<img src="${p.foto}" style="max-width:200px;border-radius:8px;margin-top:8px;">` : ""}
      <hr>
    `;
    divPosts.appendChild(card);
  });
}

carregarPosts();



const btnPostar = document.getElementById('btnPostar');
const postsContainer = document.getElementsByClassName('.posts-container');
 
btnPostar.addEventListener('click', () => {
  const relato = document.getElementById('relato').value.trim();
  const usuario = document.getElementById('usuario').value.trim();
  const local = document.getElementById('local').value.trim();
  const imagemInput = document.getElementById('imagemInput');
 
  if(!relato || !usuario || !local) {
    alert('Preencha todos os campos!');
    return;
  }
 
  let imagemURL = '';
  if(imagemInput.files && imagemInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      imagemURL = e.target.result;
      criarPost(relato, usuario, local, imagemURL);
    }
    reader.readAsDataURL(imagemInput.files[0]);
  } else {
    criarPost(relato, usuario, local, '');
  }
});
 
// FUNÇÃO PARA CRIAR POST
function criarPost(relato, usuario, local, imagemURL) {
  const post = document.createElement('div');
  post.classList.add('post-container');
 
  post.innerHTML = `
    <div class="info"><strong>${usuario}</strong> - ${local}</div>
    <div class="info">${relato}</div>
    ${imagemURL ? `<img src="${imagemURL}" alt="Imagem do post">` : ''}
  `;
 
  postsContainer.prepend(post);
 
  // Limpar formulário
  document.getElementById('relato').value = '';
  document.getElementById('usuario').value = '';
  document.getElementById('local').value = '';
  document.getElementById('imagemInput').value = '';
 
  // Mostrar tela inicial e esconder formulário
  document.getElementById('denuncia').style.display = 'none';
  document.getElementById('home').style.display = 'block';
}
function toggleMenu() {
  document.getElementById("menu").classList.toggle("active");
} 

 