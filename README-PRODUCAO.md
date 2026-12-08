# Grupo SAFE — pacote de produção auditado

## Publicação
- Publicar o conteúdo desta pasta na raiz do repositório GitHub Pages (preservar a estrutura de pastas).
- Domínio configurado no projeto: https://profissionalsafe.com.br (confirmar se o DNS e o domínio personalizado continuam apontando para este repositório).
- WhatsApp utilizado: +553191233320.
- E-mail encontrado no próprio site: contato@profissionalsafe.com.br (confirmar que está ativo).

## Itens que precisam de configuração antes de produção
1. `js/consent.js`: substituir `G-XXXXXXXXXX` pelo Measurement ID real do GA4. O script só carrega analytics após consentimento.
2. `assets/brand/og-grupo-safe.svg`: imagem Open Graph vetorial de fallback; para melhor compatibilidade com redes sociais, exportar também uma versão JPG/PNG 1200x630 e atualizar `og:image`/`twitter:image` para URL absoluta dessa imagem.
3. `paginas/privacidade.html` e `paginas/termos.html`: preencher todos os campos [PREENCHER] e submeter a revisão jurídica antes da publicação.
4. Confirmar e-mail de contato e informação de atendimento online/região. Nenhum endereço físico foi inventado.
5. Testar o formulário em celular: ele prepara a mensagem e abre WhatsApp; não é um backend de envio nem armazena dados.

## SEO técnico
- `robots.txt` e `sitemap.xml` ficam na raiz do domínio.
- A página `404.html` é reconhecida pelo GitHub Pages.
- URLs canônicas e sitemap usam o domínio acima. Se o domínio mudar, atualizar ambos.
- Página `obrigado.html` está marcada como `noindex`.

## Cookies e Analytics
- Cookies necessários: preferência de consentimento armazenada localmente.
- GA4 permanece desativado até consentimento analítico.
- O banner oferece aceitar todos, somente necessários e gerenciar.
- A implementação é uma camada básica de consentimento; validar juridicamente e tecnicamente conforme ferramentas efetivamente utilizadas.
