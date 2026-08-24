# KIXIMA.NET — Website corporativo

Código-fonte completo do website corporativo da KIXIMA.NET, uma plataforma B2B nascida em Angola que liga compradores a fornecedores qualificados.

## Tecnologia

- React 19
- Next.js 16 (App Router)
- Vite 8 com Vinext
- TypeScript
- CSS responsivo

## Executar localmente

Requer Node.js 22.13 ou superior.

```bash
npm install
npm run dev
```

O terminal indicará o endereço local da aplicação.

## Build de produção

```bash
npm run build
npm run start
```

## Estrutura

```text
app/
  globals.css       Identidade visual e estilos responsivos
  layout.tsx        Metadados e estrutura global
  page.tsx          Página corporativa completa
public/
  kixima-mark.png
  kixima-mark-reversed.png
  og.png
```

Este repositório contém exclusivamente o website corporativo. Não inclui backend, base de dados, autenticação, dashboard ou o marketplace interno da KIXIMA.
