# PDFLite · Privacy Policy & Terms

Trang Chính sách quyền riêng tư và Điều khoản sử dụng (Tiếng Việt / English) của app **PDFLite** (iOS và Android).

- `index.html`: Chính sách quyền riêng tư (dùng cho Privacy Policy URL trên App Store Connect và Google Play Console)
- `terms.html`: Điều khoản sử dụng
- Nội dung: `src/content.ts` (quyền riêng tư, `CONFIG`) và `src/terms.ts` (điều khoản)
- Chọn ngôn ngữ qua `?lang=vi` hoặc `?lang=en`
- Nội dung phải khớp mục Chính sách quyền riêng tư trong app (khoá `privacy.*` trong `src/i18n/locales/*.ts` của repo PDFLite)

```bash
yarn install
yarn dev      # chạy thử
yarn build    # xuất ra dist/
```

Mỗi lần đẩy lên nhánh `master`, GitHub Actions build và đăng lên GitHub Pages
(`.github/workflows/deploy.yml`). Cần bật **Settings → Pages → Source: GitHub Actions** trong repo một lần.

URL sau khi đăng:

- Quyền riêng tư: https://minhngoc-ngnm.github.io/PDFLite_Policy/?lang=vi
- Điều khoản: https://minhngoc-ngnm.github.io/PDFLite_Policy/terms.html?lang=vi
- Hỗ trợ: https://minhngoc-ngnm.github.io/PDFLite_Policy/?lang=vi#contact
