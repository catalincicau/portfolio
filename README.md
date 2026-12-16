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
```

## Gerar Palavra-passe de Administração (PHP)

A autenticação não deve usar palavras-passe em texto simples. Gera o *hash* seguro no terminal com PHP:

```bash
php -r "echo password_hash('A_TUA_PASSWORD_AQUI', PASSWORD_DEFAULT), PHP_EOL;"
```

Se quiseres gerar também uma palavra-passe aleatória antes de criar o *hash*:

```bash
php -r "\$pwd = bin2hex(random_bytes(16)); echo 'Password: ' . \$pwd . PHP_EOL . 'Hash: ' . password_hash(\$pwd, PASSWORD_DEFAULT) . PHP_EOL;"
```

Depois, coloca o *hash* resultante no teu ficheiro `.env` (entre aspas simples para evitar que o `$` seja interpretado como variável):

```env
ADMIN_USER=admin
ADMIN_PASSWORD_HASH='$2y$12$...'
```

## Instalação e Utilização

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/catalincicau/portfolio.git
   cd portfolio
   ```

2. **Configurar as credenciais de administração:**
   ```bash
   cp .env.example .env
   ```
   Edita o ficheiro `.env` e define o utilizador e o *hash* da palavra-passe gerada em PHP.

3. **Iniciar um servidor local com PHP:**
   ```bash
   php -S localhost:8000
   ```

4. **Aceder às páginas:**
   - **Portfólio:** `http://localhost:8000/index.html`
   - **Currículo (CV):** `http://localhost:8000/cv.html`
   - **Editor:** `http://localhost:8000/admin.html`

> **Nota em produção (Linux / Apache / Nginx):** garante que o utilizador do servidor web (ex.: `www-data`) tem permissão de escrita no `portfolio.json` e que o acesso direto HTTP ao ficheiro `.env` está bloqueado.


## Pré-visualização

| Portfólio (`index.html`) | Editor (`admin.html`) | Curriculo (`cv.html`) |
| :---: | :---: |:---: |
| ![Portfólio](docs/preview-home.png) | ![Editor](docs/preview-admin.png) |![Editor](docs/cv.png) |


## Licença

Distribuído sob a licença MIT. Consulta o ficheiro `LICENSE` para mais informações.
