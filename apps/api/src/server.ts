
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    sistema: "BATALHÃO AI AGENT FORCE",
    mensagem: "Comando-Geral operacional",
    versao: "1.0.0"
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    status: "online",
    aplicacao: "BATALHÃO AI AGENT FORCE",
    servico: "API",
    versao: "1.0.0",
    horario: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log("--------------------------------------");
  console.log(" BATALHÃO AI AGENT FORCE");
  console.log(" COMANDO-GERAL");
  console.log("--------------------------------------");
  console.log(` API executando na porta ${PORT}`);
  console.log(` http://localhost:${PORT}`);
  console.log("--------------------------------------");
});
