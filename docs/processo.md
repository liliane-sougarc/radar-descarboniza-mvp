# 🚀 Processo de Desenvolvimento — Radar Descarboniza

O **Radar Descarboniza** nasceu como um MVP de automação sustentável, com o objetivo de **mensurar e visualizar a pegada de carbono** de forma simples, didática e automatizada.

O projeto foi idealizado e liderado por **Liliane Garcia**, com **coautoria conceitual de Polyana Aguiar**, unindo visão estratégica e execução técnica.

---

## 🧭 Etapas do projeto

### 1️⃣ Concepção do MVP
- A ideia inicial era criar uma **calculadora de emissões** com foco em clareza visual e dados acessíveis.  
- A meta: **ter um protótipo funcional para portfólio** — mostrando domínio de automação, deploy e infraestrutura real.

### 2️⃣ Estrutura do sistema
- **Frontend:** HTML, CSS e JS puro, priorizando leveza e didática.  
- **Backend:** API em FastAPI (Python), com autenticação JWT e exportação em PDF.  
- **Banco:** SQLite (simples e portátil).  
- **Infraestrutura:** Docker + Nginx Proxy Manager em VPS Hostinger.

### 3️⃣ Criação dos containers
- Foram criados containers separados:
  - `radar-descarboniza` → Frontend
  - `radar-backend` → API FastAPI
  - `nginx-proxy-manager` → Proxy reverso e SSL
  - `site-vitrine` e `site-blog` → Sites de clientes (já hospedados no mesmo servidor)
- O desafio principal foi **garantir que o novo MVP não afetasse os sites em produção**.

### 4️⃣ Deploy inicial
- O primeiro deploy rodou localmente via Docker Compose.  
- O MVP funcionava em rede interna, mas apresentava falhas de roteamento quando exposto ao público (502, 504, e conflito de portas).

### 5️⃣ Criação de subdomínios
- Inicialmente tentamos `api.radar.llnautomacoesdigitais.com`, mas a Hostinger **não aceita subdomínios com ponto** (`api.radar`).
- A solução foi criar novos subdomínios independentes:
  - `apiradar.llnautomacoesdigitais.com`
  - `mvp.llnautomacoesdigitais.com` (versão pública e final)

### 6️⃣ Certificados SSL
- Foram emitidos certificados via **Let’s Encrypt**, integrados ao Nginx Proxy Manager.  
- Ocorreram múltiplas falhas de emissão até a validação correta pela Hostinger.  
- Após isso, o domínio `mvp.llnautomacoesdigitais.com` recebeu o certificado final e passou a responder em HTTPS.

### 7️⃣ Ajustes finais
- Configuração do proxy corrigida:  
  `Forward Host: radar-descarboniza`  
  `Forward Port: 80` (e não 8090).
- Após essa correção, o site passou a responder normalmente, mantendo o **vitrine e blog intactos**.

---

## 🧩 Entrega final

✅ MVP online em: [https://mvp.llnautomacoesdigitais.com](https://mvp.llnautomacoesdigitais.com)  
✅ SSL válido (Let's Encrypt)  
✅ Deploy isolado, seguro e documentado  
✅ Backend mantido privado para demonstração comercial futura  

---

## 💬 Reflexão final

> O Radar Descarboniza não é apenas um projeto técnico.  
> É um estudo sobre persistência, aprendizado e engenharia real — onde erros viram documentação e falhas viram domínio prático.
>
> Como MVP, ele representa o equilíbrio entre **propósito e execução**, unindo tecnologia e sustentabilidade.
