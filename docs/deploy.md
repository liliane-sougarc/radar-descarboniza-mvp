# ⚙️ Deploy e Infraestrutura — Radar Descarboniza

Este documento descreve a arquitetura, ambiente e comandos utilizados no **deploy do MVP Radar Descarboniza**, hospedado em VPS Hostinger.

---

## 🧱 1️⃣ Estrutura da arquitetura

### 🧩 Containers principais

| Container | Função | Porta interna | Porta exposta | Status |
|------------|--------|----------------|----------------|---------|
| `radar-backend` | API FastAPI (privado) | 8091 | 8091 | 🟢 Online |
| `radar-descarboniza` | Frontend (público) | 80 | 8090 | 🟢 Online |
| `nginx-proxy-manager` | Proxy reverso + SSL | 80, 81, 443 | 80, 81, 443 | 🟢 Online |
| `site-vitrine` | Site comercial LLN | 80 | 8081 | 🟢 Online |
| `site-blog` | Blog institucional | 80 | 8082 | 🟢 Online |

### 🔗 Rede Docker
Todos os containers estão conectados na mesma rede:
proxy_net

Essa rede é gerenciada pelo **Nginx Proxy Manager** e garante comunicação interna via nomes de container.

---

## 🌍 2️⃣ Estrutura dos domínios

| Domínio | Função | Container destino | SSL | Status |
|----------|--------|------------------|------|---------|
| `blog.vitrinedalagoa.com.br` | Site institucional | site-blog | ✅ | Online |
| `vitrine.llnautomacoesdigitais.com` | Site comercial | site-vitrine | ✅ | Online |
| `apiradar.llnautomacoesdigitais.com` | API (privado) | radar-backend | ✅ | Online |
| `mvp.llnautomacoesdigitais.com` | MVP público (frontend) | radar-descarboniza | ✅ | Online |

---

## 🧭 3️⃣ Configuração do Proxy (Nginx Proxy Manager)

### 🔹 Exemplo de Proxy Host (frontend)

| Campo | Valor |
|-------|-------|
| Domain Names | `mvp.llnautomacoesdigitais.com` |
| Scheme | `http` |
| Forward Hostname/IP | `radar-descarboniza` |
| Forward Port | `80` |
| Block Common Exploits | ✅ |
| Websockets Support | ✅ |

**Aba SSL**
- Enable SSL ✅  
- Force SSL ✅  
- HTTP/2 Support ✅  
- Certificate: Let’s Encrypt — `mvp.llnautomacoesdigitais.com`

---

## 🔐 4️⃣ Certificados SSL

### 🔹 Método usado
- **Let's Encrypt** integrado ao Nginx Proxy Manager.  
- Em caso de falhas, certificados gerados via **Hostinger painel SSL** e importados como “Custom SSL”.

### 🔹 Localização padrão (em caso de geração manual)

/etc/letsencrypt/live/mvp.llnautomacoesdigitais.com/


Arquivos:
- `fullchain.pem` → certificado (`.crt`)
- `privkey.pem` → chave privada (`.key`)

---

## 🧰 5️⃣ Comandos utilizados no VPS

### 📦 Atualização e instalação
```bash
apt update && apt upgrade -y
apt install -y docker docker-compose curl nginx

🔧 Verificar containers ativos
docker ps --format "table {{.Names}}\t{{.Ports}}"

🔍 Verificar rede Docker
docker network inspect proxy_net | grep Name

🧩 Conectar container manualmente à rede
docker network connect proxy_net radar-backend

🔄 Reiniciar serviços
docker restart nginx-proxy-manager
docker restart radar-descarboniza
docker restart radar-backend

🚀 6️⃣ Deploy do frontend

O frontend (radar-descarboniza) roda num container Nginx leve:

Dockerfile (simplificado):

FROM nginx:alpine
COPY ./frontend /usr/share/nginx/html
EXPOSE 80


Comando de build e execução:

docker build -t radar-descarboniza .
docker run -d --name radar-descarboniza -p 8090:80 radar-descarboniza

⚠️ 7️⃣ Erros comuns resolvidos
Erro	Causa	Solução
502 Bad Gateway	Proxy apontando para porta errada	Corrigir para porta 80
SSL não emitido	Subdomínio inválido ou IPv6 ativo	Emitir via Hostinger
Vitrine offline	Proxy compartilhado	Criar domínio isolado (mvp.llnautomacoesdigitais.com)
API inacessível	Backend fora da rede proxy	Conectar à proxy_net


🌱 8️⃣ Resultado final

✅ Deploy completo, com:

Domínio HTTPS válido

Frontend público e acessível

Backend privado e operacional

Infraestrutura Docker estável

Nenhum impacto em sites de produção

💬 Reflexão final

“O Radar Descarboniza não é só uma aplicação.
É a prova viva de que cada erro de deploy pode virar aprendizado documentado.”

— Liliane Garcia