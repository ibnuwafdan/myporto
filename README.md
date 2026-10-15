# Portfolio

Portfolio pribadi berbasis Next.js, Prisma, dan PostgreSQL.

## Menjalankan secara lokal

Untuk setup baru, salin `.env.example` menjadi `.env`, lalu isi `DATABASE_URL` serta kredensial Gmail SMTP (`EMAIL_USER` dan `EMAIL_PASS`). Tautan profil bersifat opsional; isi dengan alamat LinkedIn dan GitHub milik Anda sendiri agar tampil pada halaman kontak.

Pasang dependensi dan jalankan server pengembangan:

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Pemeriksaan

```bash
npm run lint
npx tsc --noEmit
npm run build
```
