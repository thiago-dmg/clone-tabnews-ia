import Confete from "./confete";

async function buscarTotalDeConteudos() {
  const resposta = await fetch(
    "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
    { next: { revalidate: 60 } },
  );
  return Number(resposta.headers.get("x-pagination-total-rows"));
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <main>
      <Confete />
      <h1>🚧 Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <p>
        Total de conteúdos publicados no TabNews:{" "}
        <strong>{total.toLocaleString("pt-BR")}</strong>
      </p>
      <p>
        <a href="https://www.tabnews.com.br">Visite o TabNews oficial</a>
      </p>
      <p>
        <a href="/">Voltar para o início</a>
      </p>
    </main>
  );
}
