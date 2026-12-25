// Ubah hasil `vercel env pull .env.vercel` menjadi .env.netlify siap impor.
// Pakai: node scripts/siapkan-env.mjs
import { readFileSync, writeFileSync } from "node:fs";

const WAJIB = ["REDIS_URL", "FONNTE_TOKEN", "RESEND_API_KEY", "ADMIN_SECRET"];
const OPSIONAL = ["ADMIN_WA", "NEXT_PUBLIC_GA_ID"];
const BUANG = /^(VERCEL|TURBO_|NX_|AWS_)/; // variabel bawaan Vercel

const hasil = new Map();
for (const baris of readFileSync(".env.vercel", "utf8").split(/\r?\n/)) {
  const m = baris.match(/^\s*([A-Za-z_]\w*)=(.*)$/);
  if (!m || BUANG.test(m[1])) continue;
  const nilai = m[2].trim().replace(/^"(.*)"$/, "$1");
  if (nilai && !nilai.includes("[SENSITIVE]")) hasil.set(m[1], nilai);
}
const kurang = WAJIB.filter((k) => !hasil.has(k));
hasil.set("AWS_LAMBDA_JS_RUNTIME", "nodejs22.x"); // wajib untuk PDF di Netlify

writeFileSync(".env.netlify", [...hasil].map(([k, v]) => `${k}=${v}`).join("\n") + "\n");
console.log("Tersimpan di .env.netlify:", [...hasil.keys()].join(", "));
if (kurang.length) console.log("\nISI MANUAL (kosong/sensitive):", kurang.join(", "));
for (const k of OPSIONAL) if (!hasil.has(k)) console.log("Cek (opsional):", k);
