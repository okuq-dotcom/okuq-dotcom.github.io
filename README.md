# 研究と制作

GitHub Pages でそのまま動くサイトです。

- `research/` 研究の部屋(考察、仮説、読んで考えたこと)
- `making/` 制作の部屋(つくったものなら何でも)
- `works/` それぞれの記事
- `motion.js` 図の動き
- `template/` 新しい記事用のひな形

## 記事を足す

1. `template` フォルダを `works/記事の名前(半角英数字)` にコピーする
2. 写真を入れ、`index.html` の文章を書き換える。`noindex` の行を消す
3. 研究の記事なら、戻り先のリンク2か所を `research` に変える
4. 載せる部屋の `index.html` に `<li>…</li>` を足す。形は下の例をコピーする。最初の1本なら「準備中」の行を消す

```html
<li><a class="work" href="../works/記事の名前/">
<div class="pic"><img src="../works/記事の名前/main.jpg" alt="写真の説明"></div>
<div class="txt">
<h2>タイトル</h2>
<p>説明を1〜2文で。</p>
</div></a></li>
```

## 英語版

`en/` の中に、同じ構成の英語ページがあります。日本語の記事を直したら、`en/` の同じ場所も直してください。
