# ⚠️ Erros e Soluções — Radar Descarboniza

Este documento reúne os principais **problemas enfrentados** durante o desenvolvimento e deploy do MVP, com foco em aprendizado técnico.

---

## 🔧 1️⃣ Erro 502 / 504 — Bad Gateway

**Causa:**  
O Nginx Proxy Manager não conseguia se comunicar com o container do frontend (`radar-descarboniza`).  

**Diagnóstico:**  
Verificado com `curl http://radar-descarboniza:8090/health` e `docker network inspect proxy_net`.  
O container estava ativo, mas o proxy usava a porta errada (8090 ao invés de 80).

**Solução:**  
No Proxy Manager, alterado o destino para:
Forward Hostname: radar-descarboniza
Forward Port: 80


---

## 🔐 2️⃣ Certificado SSL — falhas de emissão

**Causa:**  
Let’s Encrypt falhava por DNS IPv6 e subdomínios inválidos.

**Solução:**  
Gerar SSL direto na Hostinger e vincular via Proxy Manager.  
Posteriormente, criar subdomínio válido (`apiradar.llnautomacoesdigitais.com` → depois `mvp.llnautomacoesdigitais.com`).

---

## 🌐 3️⃣ Subdomínio `api.radar` rejeitado

**Causa:**  
A Hostinger não aceita subdomínios com “ponto” no nome (interpreta como outro nível DNS).

**Solução:**  
Novo subdomínio criado: `apiradar.llnautomacoesdigitais.com`.

---

## ⚙️ 4️⃣ Conflito de rede Docker

**Causa:**  
Containers estavam em redes diferentes, impedindo o Proxy Manager de enxergar o backend.

**Diagnóstico:**  
`docker network inspect proxy_net` mostrou ausência do `radar-backend`.

**Solução:**  
Reconectar manualmente:
```bash
docker network connect proxy_net radar-backend

Depois, o backend respondeu corretamente a curl http://radar-backend:8091/health.

🧱 5️⃣ Risco de queda do vitrine

Causa:
Proxy compartilhado entre múltiplos projetos (vitrine, blog, radar).
Alterações de SSL e porta afetavam domínios ativos.

Solução:
Criar domínio independente (mvp.llnautomacoesdigitais.com) com container isolado.
Mantendo vitrine e blog intactos.

🧩 6️⃣ Falhas de CORS no frontend

Causa:
Chamadas da API rejeitadas por políticas de origem cruzada.

Solução:
Adicionado allow_origins=["*"] no backend FastAPI.
Após isso, a comunicação front–back passou a funcionar normalmente.

💬 7️⃣ Aprendizado chave

Sempre testar curl interno dentro do container antes de editar Proxy Hosts.

Em VPS compartilhados, isolar MVPs com subdomínios próprios.

Validar SSL via painel do provedor (Hostinger) antes de depender de Let’s Encrypt.

Documentar tudo — inclusive os erros.

✅ Resultado final

Após corrigir todos os problemas:

O Radar Descarboniza foi publicado com SSL ativo.

Nenhum outro projeto do servidor foi afetado.

A documentação se tornou parte fundamental do portfólio.

💡 Lição: Um MVP real não é sobre perfeição.
É sobre resiliência, aprendizado e entrega de valor, mesmo sob pressão.


