async function buscar() {
  const q = document.getElementById('search').value.toLowerCase();

  try {
    const resp = await fetch("dados.json"); // ou "links.json" se renomear
    const dados = await resp.json();

    let encontrado = false;

    for (let item of dados) {
      // verifica se alguma palavra-chave está na busca
      if (item.keywords.some(k => q.includes(k))) {
        window.open(item.link, "_blank");  // redireciona
        encontrado = true;
        break;
      }
    }

    if (!encontrado) {
      alert("Nenhum resultado encontrado. Tente: Vestibular, Matrícula, Contato ou IDPS.");
    }
  } catch (e) {
    console.error("Erro ao carregar dados.json", e);
    alert("Erro ao carregar dados de busca.");
  }
}

// 🔑 Captura o Enter no campo de busca
document.getElementById("search").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    buscar();
  }
});