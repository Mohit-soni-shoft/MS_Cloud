# MS Cloud - GitHub + Vercel + Backend (Hinglish guide)

## Pehle ye samajh lo
- **Ek hi website**: Admin = `https://aapki-site.vercel.app/` aur Client = `https://aapki-site.vercel.app/portal`. Dono ek hi Next.js project me hain.
- **Backend (FastAPI + MQTT) Vercel par nahi chal sakta**, kyunki MQTT ko 24x7 chalne wala process chahiye aur SQLite file chahiye. Vercel serverless hai, har request ke baad band ho jata hai.
  Isliye: **Frontend -> Vercel**, **Backend -> Render (ya Railway / VPS)**.
- Frontend `/api/...` calls same site par bhejta hai, aur Vercel unko backend ko forward kar deta hai (`BACKEND_URL`). Is wajah se CORS / https-http ki problem nahi aati.

## Step 1: GitHub par upload
1. github.com par naya **private** repo banao (jaise `ms-cloud`).
2. Is folder (jisme `START.bat`, `frontend`, `backend` hain) me terminal kholo:
```
git init
git add .
git commit -m "MS Cloud v2.5.0"
git branch -M main
git remote add origin https://github.com/APNA-USERNAME/ms-cloud.git
git push -u origin main
```
`.env` aur database file `.gitignore` se bahar hain, wo upload nahi hongi (sahi hai).

## Step 2: Backend deploy (Render)
1. render.com -> New -> **Blueprint** -> apna GitHub repo chuno (`render.yaml` apne aap padh lega).
2. `ADMIN_PASSWORD` apna strong password daalo. `JWT_SECRET` apne aap ban jayega.
3. Deploy hone ke baad URL milega, jaise `https://mscloud-api.onrender.com`. `/health` kholke check karo.
4. Dhyan: **persistent disk (database ke liye) free plan par nahi milti.** Free plan par har restart me data ud jata hai. Isliye `starter` plan rakha hai.

## Step 3: Frontend deploy (Vercel)
1. vercel.com -> Add New -> Project -> GitHub repo chuno.
2. **Root Directory = `frontend`** (ye zaroori hai). Framework: Next.js (auto).
3. Environment Variables me sirf ye daalo:
   - `BACKEND_URL` = `https://mscloud-api.onrender.com` (Step 2 wala URL, end me `/` nahi)
   - `NEXT_PUBLIC_API_URL` **mat daalo**.
4. Deploy dabao. Phir `BACKEND_URL` badalni ho to Redeploy karna padega.

## Step 4: Test
- `https://aapki-site.vercel.app/` -> Admin login (ID `admin`, password wo jo Render me daala)
- `https://aapki-site.vercel.app/portal` -> Client login

## Local me pehle jaisa hi
`START.bat` ab bhi waise hi chalta hai (localhost:3000 aur :8000), kuch nahi badla.

## Kya badla gaya
- `frontend/next.config.mjs`: `/api/*` ko `BACKEND_URL` par forward karta hai.
- `frontend/src/lib/api.ts`: online hone par same-site API use karta hai, localhost par purana tareeka.
- `backend/Dockerfile`, `render.yaml`: backend deploy ke liye.
- `.gitignore`: `backup/` folder GitHub par nahi jayega.
