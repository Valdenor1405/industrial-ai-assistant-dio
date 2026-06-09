const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", (req, res) => {
  const { message } = req.body;

  let resposta = "";

  if (message.toLowerCase().includes("válvula")) {
    resposta =
      "Uma válvula de segurança protege equipamentos contra sobrepressão, liberando fluido automaticamente quando o limite configurado é atingido.";
  } else if (message.toLowerCase().includes("caldeira")) {
    resposta =
      "Uma caldeira é um equipamento destinado à geração de vapor através do aquecimento de água.";
  } else if (message.toLowerCase().includes("manutenção")) {
    resposta =
      "A manutenção industrial pode ser preventiva, preditiva ou corretiva, visando aumentar a disponibilidade dos equipamentos.";
  } else {
    resposta =
      "Pergunta recebida com sucesso. Esta é uma resposta simulada do assistente industrial.";
  }

  res.json({
    response: resposta,
  });
});

app.listen(5000, () => {
  console.log("Servidor rodando na porta 5000");
});