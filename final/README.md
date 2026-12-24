# FA26 BCS B Lab Final

**Name:** Hussnain Ali Khokhar

**Registration number:** SP24-BCS-156

## Personal numbers

- N = 56
- P = (56 mod 5) + 8 = 9 products
- S = (56 mod 4) + 4 = 4 products per page
- L = (56 mod 6) + 2 = 4

## Run

```bash
cd final
npm install
npm run seed
npm start
```

Copy `.env.example` to `.env` and set `MONGO_URI`, `PORT` (optional), `ADMIN_PASSWORD`, and `SESSION_SECRET`.

## Routes

- `GET /` - searchable, filterable, sortable and paginated product catalogue
- `GET /products/:id` - product detail page
- `GET /admin/login` - administrator login form
- `POST /admin/login` - verifies the administrator password
- `POST /admin/logout` - destroys the administrator session
- `GET /admin/products` - protected administrator product list
- `GET /admin/products/new` - protected product creation form
- `POST /admin/products` - protected product creation
- `GET /admin/products/:id/edit` - protected product edit form
- `POST /admin/products/:id` - protected product update
- `POST /admin/products/:id/delete` - protected product deletion

## Changed files

- `app.js`
- `package.json`
- `.gitignore`
- `.env.example`
- `models/Product.js`
- `seed.js`
- `routes/products.js`
- `routes/admin.js`
- `middleware/requireAdmin.js`
- `views/index.ejs`
- `views/product.ejs`
- `views/404.ejs`
- `views/500.ejs`
- `views/partials/header.ejs`
- `views/partials/footer.ejs`
- `views/admin/login.ejs`
- `views/admin/list.ejs`
- `views/admin/form.ejs`
- `public/css/style.css`
- `public/js/script.js`
- `README.md`

## AI tools

- GitHub Copilot / Copilot SDK
