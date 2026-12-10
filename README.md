# UI Studio — Biblioteca de Componentes React

Projeto desenvolvido para o **Entregável 2**, com React, Vite e Tailwind CSS. O objetivo é criar uma pequena biblioteca de componentes reutilizáveis, com aparência configurável por meio de props.

## Tecnologias
- React 18
- Vite
- Tailwind CSS 3
- JavaScript (ES Modules)

## Como executar

É necessário ter Node.js instalado.

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Componentes

| Componente | Props principais | Descrição |
|---|---|---|
| `Button` | `variant`, `size`, `disabled`, `onClick` | Botões primary, secondary, danger, outline e ghost. |
| `Badge` | `variant`, `dot` | Etiquetas de status success, error, warning, info e neutral. |
| `Input` | `label`, `type`, `value`, `onChange`, `error`, `helperText` | Campo controlado com estados normal, erro e desabilitado. |
| `Card` | `title`, `description`, `footer`, `className` | Cartão reutilizável refatorado com Tailwind CSS. |
| `Alert` | `variant`, `title`, `onClose` | Alerta com variantes success, error e warning. |

As classes das variantes são definidas em mapas de classes estáticas. Isso permite que o Tailwind identifique todas as classes durante a compilação, sem depender de nomes de classe montados dinamicamente.

## Estrutura

```text
src/
├── components/
│   ├── Alert.jsx
│   ├── Badge.jsx
│   ├── Button.jsx
│   ├── Card.jsx
│   └── Input.jsx
├── App.jsx
├── index.css
└── main.jsx
index.html
tailwind.config.js
postcss.config.js
vite.config.js
package.json
```

## Configuração do Tailwind

O arquivo `tailwind.config.js` aponta para o HTML principal e para todos os arquivos de componentes dentro de `src`:

```js
content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}']
```

As diretivas `@tailwind base`, `@tailwind components` e `@tailwind utilities` estão em `src/index.css`, que é importado pelo `src/main.jsx`.

## Reflexão: Tailwind CSS ou CSS tradicional?

**Vantagens do Tailwind CSS:** permite estilizar diretamente no JSX usando classes utilitárias, acelera a criação de interfaces, facilita manter espaçamentos e cores consistentes e evita criar muitos arquivos CSS separados. Também funciona muito bem com componentes reutilizáveis, pois cada componente pode receber props e escolher conjuntos de classes diferentes.

**Desvantagens do Tailwind CSS:** o JSX pode ficar com muitas classes e parecer poluído; é necessário conhecer as utilitárias do framework; e a personalização pode exigir configuração adicional. Em projetos pequenos, CSS tradicional pode ser mais simples para estilos muito específicos ou animações complexas.

**Conclusão:** Tailwind é uma boa escolha quando queremos desenvolver interfaces rapidamente e manter um padrão visual. O CSS tradicional continua sendo útil quando precisamos de regras muito específicas ou preferimos separar totalmente estrutura e estilo.

---
Projeto acadêmico — Entregável 2.
