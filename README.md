<div align="center">

# 💇‍♀️ BeautyHair by JM ✨

### *Seu cabelo merece um ritual só dele.*

Loja virtual de produtos capilares onde o carrinho termina numa conversa no Direct do Instagram. 💬

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsivo](https://img.shields.io/badge/📱_Responsivo-8B6A2B?style=for-the-badge)
![Zero frameworks](https://img.shields.io/badge/frameworks-zero-3E2A1F?style=for-the-badge)

<br>

### 🌐 [Ver a loja no ar →](https://eduard0-dev.github.io/BeautyHairByJM/)

<img src="docs/inicio.jpg" alt="Página inicial da BeautyHair by JM" width="90%">

</div>

---

## 🛍️ O que tem na loja?

| | |
|---|---|
| 🧴 **11 produtos** | Óleos, mousses, body splash, toucas de cetim, piranhas e kits |
| 🏷️ **6 categorias** | Cabelo · Perfumaria · Acessórios · Kits · Skincare · Maquiagem |
| 👜 **Sacola de compras** | Adicione, aumente ou diminua a quantidade e veja o total na hora |
| 📸 **Pedido pelo Instagram** | O pedido é copiado sozinho e o Direct já abre pronto |
| 🧖‍♀️ **Ritual em 4 passos** | Limpar → Tratar → Condicionar → Finalizar |
| ❓ **Dúvidas frequentes** | Pagamento, entrega e qual produto escolher |

---

## 🪄 Como funciona a compra

```mermaid
flowchart LR
    A[👀 Escolhe os produtos] --> B[👜 Adiciona à sacola]
    B --> C[✨ Clica em Finalizar pelo Instagram]
    C --> D[📋 Pedido copiado automaticamente]
    D --> E[💬 Cola no Direct e envia]
    E --> F[🚚 Frete e pagamento combinados por lá]
```

Nada de cadastro, senha ou checkout complicado: é escolher, colar e conversar. 💁‍♀️

---

## 📸 Por dentro do site

<table>
  <tr>
    <td width="68%"><img src="docs/produtos.jpg" alt="Vitrine de produtos com filtros por categoria"></td>
    <td rowspan="2" align="center"><img src="docs/celular.jpg" alt="Versão para celular" width="95%"><br><sub>📱 No celular</sub></td>
  </tr>
  <tr>
    <td><img src="docs/sacola.jpg" alt="Sacola de compras aberta com o total do pedido"></td>
  </tr>
  <tr>
    <td align="center"><sub>🛒 Vitrine com filtros e a sacola em ação</sub></td>
    <td></td>
  </tr>
</table>

---

## 🗂️ Estrutura do projeto

```
BeautyHairByJM/
├── index.html   → estrutura da loja
├── style.css    → todo o visual
├── script.js    → produtos, filtros, sacola e pedido pelo Instagram
├── img/         → fotos dos produtos, logo e ícone
└── docs/        → capturas usadas neste README
```

---

## 🚀 Como rodar

Não precisa instalar nada! 🎉

```bash
git clone https://github.com/Eduard0-dev/BeautyHairByJM.git
```

Depois é só abrir o `index.html` no navegador. Pronto, a loja está no ar no seu computador. ✅

---

<details>
<summary>🎨 <b>Quer personalizar a loja? Clique aqui</b></summary>

<br>

Tudo fica no bloco `CONFIGURAÇÃO` dentro do `script.js`:

```js
const LOJA = {
  nome: "BeautyHair by JM",   // nome da loja
  instagram: "",              // @ do perfil, sem o arroba
  faixa: "Envio para todo o Brasil · Atendimento pelo Instagram"
};
```

E cada produto é uma linha na lista `PRODUTOS`, com nome, categoria, preço, foto e etiqueta (`"Novo"`, `"Destaque"`, `"Economize"`...). As fotos ficam na pasta `img/`: é só trocar o arquivo.

</details>

---

<div align="center">

Feito com 💛 por **[Eduardo Lopes](https://github.com/Eduard0-dev)**

⭐ Curtiu? Deixa uma estrela no repositório!

</div>
