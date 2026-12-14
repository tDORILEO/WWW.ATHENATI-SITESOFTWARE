# Athena TI Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (- [ ]) syntax for tracking.

**Goal:** Transformar o site atual da Athena TI em uma apresentação profissional e autoral de Tauan Dorileo, centrada em automação, dados e sistemas úteis.

**Architecture:** Manter o site totalmente estático, separando marcação, apresentação e comportamento em index.html, styles.css e site.js. Usar testes nativos do Node para fixar os contratos de conteúdo, acessibilidade e geração segura do link de WhatsApp, seguidos de validação visual responsiva.

**Tech Stack:** HTML5 semântico, CSS responsivo, JavaScript ES modules, Node.js node:test.

**Spec:** docs/superpowers/specs/2026-12-14-athena-ti-redesign-design.md

## Global Constraints

- Não inventar clientes, depoimentos, métricas, equipe ou anos de mercado.
- Preservar o número de WhatsApp 5565981294974.
- Manter a entrega estática, sem framework, backend, banco de dados ou dependências.
- Usar apenas informações verificáveis do perfil público de Tauan e do repositório.
- Não usar setas decorativas em botões ou links.
- Respeitar prefers-reduced-motion e manter textos de corpo com pelo menos 16px.

## Review Focus

- Telas de 320px a 1440px: nenhum texto, diagrama, menu ou diálogo pode causar rolagem horizontal.
- JavaScript indisponível: especialidades, método, sobre e contatos externos continuam legíveis e utilizáveis.
- Nome vazio ou composto só por espaços: o formulário não abre o WhatsApp e devolve foco ao campo.
- Fechamento do diálogo por botão, Escape ou clique fora: o foco retorna ao elemento que abriu o diálogo.
- Movimento reduzido: transições e animações são removidas sem esconder conteúdo.

---

### Task 1: Estrutura editorial e direção visual

**Files:**
- Modify: index.html
- Create: styles.css
- Create: tests/site-structure.test.mjs

**Interfaces:**
- Consumes: AZUL.jpeg como símbolo existente da marca; conteúdo aprovado no spec.
- Produces: IDs especialidades, metodo, sobre e contato; elementos contactDialog, contactForm, name, interest, message, closeDialog e menuToggle usados pela Task 2.

- [ ] **Step 1: Escrever os testes estruturais que falham**

Criar testes/site-structure.test.mjs com node:test. Ler index.html e styles.css e verificar: idioma pt-BR; meta description específica; links para Especialidades, Método, Sobre e Contato; frase principal aprovada; exatamente três blocos de especialidade; nome Tauan Dorileo; links GitHub e LinkedIn; diálogo com os IDs da interface; stylesheet externo; viewport; media queries em 850px e 550px; regra prefers-reduced-motion; font-size do body de pelo menos 16px; ausência dos glifos decorativos ↗ e ↓.

- [ ] **Step 2: Executar o teste e confirmar a falha**

Run: node --test tests/site-structure.test.mjs
Expected: FAIL porque styles.css não existe e a estrutura atual não contém Sobre nem a mensagem aprovada.

- [ ] **Step 3: Reescrever index.html com a narrativa aprovada**

Criar HTML semântico para cabeçalho, abertura, três especialidades, método em quatro etapas, apresentação de Tauan, contato, rodapé e diálogo. Manter todos os fatos dentro do spec, usar links externos com rel="noopener noreferrer" e deixar o conteúdo principal funcional sem JavaScript.

- [ ] **Step 4: Criar styles.css com o sistema visual aprovado**

Definir tokens azul-marinho, azul elétrico, branco quente e cinzas de leitura; tipografia do sistema; composição assimétrica; diagrama de fluxo em CSS; estados de foco visíveis; menu móvel; diálogo; breakpoints 850px e 550px; largura mínima segura de 320px; e redução de movimento.

- [ ] **Step 5: Executar o teste estrutural**

Run: node --test tests/site-structure.test.mjs
Expected: PASS em todos os contratos de conteúdo, estrutura e CSS.

- [ ] **Step 6: Confirmar que os arquivos não dependem de recursos remotos**

Run: grep -nE 'https?://.*(css|js|woff|fonts)' index.html styles.css || true
Expected: nenhuma fonte, folha de estilo ou script remoto; apenas links de navegação para GitHub, LinkedIn e WhatsApp são permitidos.

- [ ] **Step 7: Commit**

Run: git add index.html styles.css tests/site-structure.test.mjs && git commit -m "feat: redesign Athena TI presentation"

### Task 2: Interações acessíveis e contato pelo WhatsApp

**Files:**
- Modify: index.html
- Create: site.js
- Create: tests/site-behavior.test.mjs

**Interfaces:**
- Consumes: IDs e atributos data-interest produzidos pela Task 1.
- Produces: buildWhatsAppUrl(fields) -> string|null e initSite(documentRef, openWindow) -> void exportados por site.js.

- [ ] **Step 1: Escrever testes de comportamento que falham**

Criar tests/site-behavior.test.mjs importando buildWhatsAppUrl. Cobrir nome vazio, remoção de espaços laterais, interesse selecionado, mensagem opcional, caracteres acentuados, quebra de linha e número fixo 5565981294974. Acrescentar ao teste estrutural asserções para script type="module", aria-expanded inicial, aria-controls, rótulos de formulário e botão de fechar sem seta.

- [ ] **Step 2: Executar os testes e confirmar a falha**

Run: node --test tests/site-behavior.test.mjs tests/site-structure.test.mjs
Expected: FAIL porque site.js e seus exports ainda não existem.

- [ ] **Step 3: Implementar buildWhatsAppUrl(fields)**

Em site.js, normalizar name e message com trim; retornar null para nome vazio; montar a mensagem em português; aplicar encodeURIComponent; e devolver a URL https://wa.me/5565981294974?text=... sem efeitos colaterais.

- [ ] **Step 4: Executar o teste da função pura**

Run: node --test tests/site-behavior.test.mjs
Expected: PASS para nome vazio, caracteres acentuados e mensagem opcional.

- [ ] **Step 5: Implementar initSite(documentRef, openWindow)**

Conectar menu móvel, botões data-interest e formulário. Controlar aria-expanded e hidden; guardar o acionador do diálogo; fechar por botão, Escape e clique no backdrop; devolver foco ao acionador; usar buildWhatsAppUrl no submit; abrir a URL com target _blank e noopener,noreferrer; não falhar quando um elemento opcional estiver ausente.

- [ ] **Step 6: Carregar site.js como módulo em index.html**

Adicionar script type="module" no fim do body e remover todo JavaScript inline antigo.

- [ ] **Step 7: Executar a suíte completa**

Run: node --test tests/*.test.mjs
Expected: PASS em todos os testes, sem warnings ou recursos ausentes.

- [ ] **Step 8: Commit**

Run: git add index.html site.js tests/site-behavior.test.mjs tests/site-structure.test.mjs && git commit -m "feat: add accessible contact interactions"

### Task 3: Validação visual e acabamento

**Files:**
- Modify: index.html
- Modify: styles.css
- Modify: site.js somente se uma falha funcional for encontrada
- Modify: tests/site-structure.test.mjs ou tests/site-behavior.test.mjs somente para reproduzir uma falha encontrada

**Interfaces:**
- Consumes: página completa das Tasks 1 e 2.
- Produces: versão final responsiva e verificada, sem mudança de API pública.

- [ ] **Step 1: Ler a orientação local de preview da skill Sites**

Ler skills/sites/references/preview/local.md antes de iniciar qualquer servidor ou captura.

- [ ] **Step 2: Iniciar preview local e inspecionar desktop**

Validar em aproximadamente 1440x900: hierarquia, contraste, alinhamento do diagrama, ausência de aparência repetitiva, links e abertura/fechamento do diálogo.

- [ ] **Step 3: Inspecionar tablet e celular**

Validar em 768x1024 e 320x720: menu, ordem do conteúdo, alvos de toque, diálogo, foco, quebras do título e ausência de rolagem horizontal.

- [ ] **Step 4: Fixar qualquer regressão com teste antes da correção**

Para cada falha encontrada, adicionar primeiro uma asserção que falha ao teste proprietário, executar para confirmar FAIL, aplicar a menor correção e executar novamente para confirmar PASS.

- [ ] **Step 5: Executar verificações finais**

Run: node --test tests/*.test.mjs && git diff --check
Expected: todos os testes PASS e git diff --check sem saída.

- [ ] **Step 6: Revisar integridade editorial**

Confirmar por leitura que não há clientes, métricas, depoimentos ou experiência inventados; que Tauan aparece como responsável técnico; e que GitHub, LinkedIn e WhatsApp apontam para os destinos aprovados.

- [ ] **Step 7: Commit**

Run: git add index.html styles.css site.js tests && git commit -m "fix: polish responsive Athena TI experience"
