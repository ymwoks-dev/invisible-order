# Invisible Order

ポートフォリオサイト（静的 HTML）。GitHub Pages での公開を想定しています。

## ローカルで見る

```bash
python3 -m http.server 8080 --directory .
```

ブラウザで http://localhost:8080/ を開きます。

## GitHub Pages に載せる

1. 新しいリポジトリを作り、このフォルダの中身をプッシュします。
2. リポジトリの Settings → Pages で、Source を `main`（または `docs`）のルートにします。
3. 公開 URL が決まったら、`index.html` の `og:image` と `twitter:image` を絶対 URL に直してください。例:

   `https://<user>.github.io/<repo>/images/og-image.jpg`

独自ドメインを使う場合は、同じフォルダに `CNAME` ファイル（中身はドメイン名のみ）を置きます。
