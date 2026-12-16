# Portfólio & CV Dinâmico (JSON + Painel de Administração)

Template de portfólio profissional leve e sem dependências externas, alimentado por um único ficheiro `portfolio.json`. Inclui página pública (`index.html`), currículo pronto para impressão/PDF (`cv.html`) e painel de edição autenticado (`admin.html`).

## Funcionalidades

- **Fonte única de verdade (`portfolio.json`)**: atualiza o site e o currículo em simultâneo.
- **Currículo dinâmico (`cv.html`)**: layout editorial otimizado para ecrã e exportação direta para PDF (`Imprimir / Guardar PDF`).
- **Painel de administração (`admin.html`)**: interface limpa com secções recolhíveis, atalho `Ctrl+S` e autenticação via PHP.
- **Zero frameworks pesados**: HTML5, CSS3, JavaScript vanilla e backend minimalista em PHP.

## Estrutura do Projeto

```text
├── index.html          # Página principal do portfólio
├── cv.html             # Versão imprimível / PDF do currículo
├── admin.html          # Painel de edição do portfolio.json
├── style.css           # Estilos da página principal
├── portfolio.json      # Dados do portfólio e currículo
├── .env.example        # Modelo de configuração de autenticação
├── api/
│   ├── login.php       # Autenticação do painel admin
│   └── save.php        # Gravação segura do portfolio.json
├── js/                 # Scripts modulares da interface
└── assets/
    ├── cv/             # Ficheiros PDF estáticos (opcional)
    └── img/            # Fotografia de perfil e imagens de projetos

## Gerar Palavra-passe de Administração (PHP)

A autenticação não deve usar palavras-passe em texto simples. Gera o *hash* seguro no terminal com PHP:

```bash
php -r "echo password_hash('A_TUA_PASSWORD_AQUI', PASSWORD_DEFAULT), PHP_EOL;"
