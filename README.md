# 🌎 Radar Descarboniza — MVP

O **Radar Descarboniza** é um MVP (Mínimo Produto Viável) criado para demonstrar uma solução inteligente de cálculo e visualização de pegada de carbono.  
O projeto nasceu da ideia de tornar acessível a mensuração de emissões e ajudar empresas a visualizarem, de forma prática e educativa, seu impacto ambiental.

🔗 **Demonstração pública:** [https://mvp.llnautomacoesdigitais.com](https://mvp.llnautomacoesdigitais.com)

---

## 🎯 Objetivo

Criar uma ferramenta funcional e visualmente clara para **servir como portfólio técnico e conceitual**, destacando:

- Desenvolvimento de um **frontend limpo e didático**.  
- Integração com API em FastAPI (backend privado, não incluído neste repositório).  
- **Deploy completo em VPS** (Hostinger) com containers Docker.  
- Configuração de SSL e Proxy reverso.  
- Resolução de erros reais de infraestrutura (DNS, 502, certificados, redes Docker).  

Este repositório contém  a **documentação do processo** — desde o raciocínio do MVP até os desafios enfrentados durante o deploy.

---

## ⚙️ Tecnologias utilizadas

- **HTML5 / CSS3 / JavaScript**
- **Chart.js** (gráficos)
- **FPDF / PDF export (via backend)**
- **Docker / Nginx Proxy Manager**
- **VPS Hostinger**
- **Let's Encrypt (SSL)**

---

## 🧠 Estrutura do repositório

radar-descarboniza-mvp/
│
├── frontend/ # Código visual do MVP
│ ├── index.html
│ ├── script.js
│ └── styles.css
│
├── docs/
│ ├── processo.md # Etapas do desenvolvimento e decisões
│ ├── erros-e-solucoes.md # Principais desafios técnicos
│ └── deploy.md # Configuração do ambiente e SSL
│
└── README.md


---

## 💬 Aprendizados e bastidores

Durante a construção e deploy deste MVP, surgiram desafios que envolveram:
- Conflitos de rede Docker (`proxy_net`, `bridge`)  
- Falhas de SSL e subdomínios bloqueados (`api.radar...`)  
- Erros 502 e 504 por isolamento de containers  
- Configuração de Proxy reverso sem afetar outros sites no mesmo VPS  

Cada obstáculo foi transformado em aprendizado prático — documentado nos arquivos da pasta `docs/`.

---

## 🧩 Status do projeto

🟢 MVP **ativo e funcional**  
🔒 Backend **privado (não incluso neste repositório)**  
🧱 Infraestrutura **Dockerizada e documentada**

---

## ✨ Créditos e Coautoria

Desenvolvido por **Liliane Garcia** — idealização, arquitetura e implementação técnica do MVP.  
Conceito e coautoria estratégica por **Polyana Aguiar**, responsável pela visão de negócio e estrutura conceitual do projeto.

> Este MVP representa a união entre **propósito sustentável, tecnologia e automação inteligente** — um estudo real de resiliência, execução e aprendizado em ambiente de produção.

---

## 📬 Contato

- 💼 [LinkedIn – Liliane Garcia](https://www.linkedin.com/in/lilianedesouzagarcia)
- llnautomacoes@gmail.com
