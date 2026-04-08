# 🌐 Projeto Interativo Web

Este projeto é uma **página web interativa** com recursos como **slider de imagens**, **player de áudio**, **atividades discursivas e objetivas**, **cards de features expansíveis** e **FAQ interativo**. Foi desenvolvido utilizando **HTML, CSS e JavaScript puro (vanilla JS)**.

---

## 📦 Como rodar

1. Clone o repositório:
```bash
git clone https://github.com/Matheus-Correa-Fiori/edtech.git
```

2. Entre na pasta do projeto:
```bash
cd edtech
```

3. Rode um servidor local usando serve:
```bash
npx serve
# Acesse em http://localhost:3000
```

4. Interaja com os componentes:
* **Slider:** navegue pelas imagens com os botões ou dots.
* **Features:** clique em "Abrir/Fechar".
* **Áudio:** play/pause, ajuste de volume e mute.
* **Atividades:** responda perguntas discursivas e objetivas e veja feedback.
* **FAQ:** clique nas perguntas para abrir/fechar respostas.

---

## 🛠 Decisões técnicas
* **JavaScript Vanilla:** sem frameworks para simplicidade e fácil manutenção.
* **Módulos por funcionalidade:** cada bloco (slider, features, áudio, atividades, FAQ) é independente.
* **Persistência com ```sessionStorage```:** respostas das atividades são salvas temporariamente.
* **Acessibilidade:** botões desabilitados quando necessário, ```aria-expanded```no FAQ e feedback visual/textual.
* **Player de áudio avançado:** barra de progresso interativa, controle de volume e mute, play/pause assíncrono.
* **Responsividade:** o layout assume classes CSS como ```.active``` e ```.hidden``` para interações visuais.

---

## 📂 Estrutura do projeto
```bash
/
├─ index.html       # Página principal
├─ css/
│  └─ styles.css    # Estilos da página
├─ js/
│  └─ script.js     # JavaScript com slider, áudio, atividades e FAQ
└─ README.md        # Documentação do projeto
```

### Componentes principais
* **Slider (```.slider__image```, ```.slider__dots```):** navegação entre imagens com dots e botões.
* **Features (```.feature-card```):** cards expansíveis.
* **Áudio (```#audio```, ```.audio__play```, ```.audio__volume-range```):** player customizado.
* **Atividades (```.activity-card```):**
  * Discursiva: textarea, responder/alterar, feedback.
  * Objetiva: múltipla escolha, responder/alterar, feedback.
* **FAQ (```.faq-item```):** perguntas clicáveis com respostas dinâmicas.

---

## 📝 Regras das atividades
* **Atividade discursiva:**
  O feedback de resposta correta só é exibido quando o texto digitado **contém a palavra** ```"lorem"``` (case-insensitive).
* **Atividade objetiva:**
  O feedback de resposta correta só é exibido quando a opção marcada é a **B**.
* Ambas as atividades salvam o estado no ```sessionStorage```, permitindo retomar ou alterar respostas.

---

## ✅ Observações
* Todos os elementos HTML devem ter **classes e IDs corretos** conforme o JavaScript.
* Compatível com **navegadores modernos (ES6+).**
* Projeto totalmente **client-side**, sem backend necessário.
