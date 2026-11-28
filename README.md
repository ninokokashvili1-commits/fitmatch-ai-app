# FitMatch AI — ვირტუალური მორგებისა და AI სტილისტის პლატფორმა

**FitMatch AI** არის ვებ-აპლიკაცია, რომელიც მომხმარებლებს ეხმარება ონლაინ შოპინგისას ვირტუალურად მოირგონ სასურველი სამოსი და მიიღონ პერსონალური AI სტილისტის რეკომენდაციები.

🌐 **Live Demo:** [https://fitmatch-ai-app-r4ad.vercel.app](https://fitmatch-ai-app-r4ad.vercel.app)

---

## ძირითადი ფუნქციონალი

* **ვირტუალური მორგება (Virtual Try-On):** მომხმარებლის ფოტოსა და სასურველი სამოსის გაერთიანება AI მოდელის მეშვეობით.
* **AI სტილისტის ანალიზი:** სტილის, ფერების შეხამებისა და გარემოს (Casual, საქმიანი, საღამოს) მიხედვით პერსონალური რჩევების გენერაცია.
* **მომხმარებელთა კვლევის სისტემა (`/survey`):** უკუკავშირის შეგროვება და ავტომატური შენახვა Google Sheets-ში.

---

## გამოყენებული ტექნოლოგიები

* **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS
* **Backend:** Next.js Serverless API Routes (`/api/tryon`, `/api/stylist`, `/api/survey`)
* **მონაცემთა ბაზა / ინტეგრაცია:** Google Sheets + Google Apps Script
* **Deployment & CI/CD:** GitHub + Vercel

---

## პროექტის სტრუქტურა

```text
├── app/
│   ├── api/
│   │   ├── stylist/route.ts   # AI სტილისტის API
│   │   ├── survey/route.ts    # კითხვარის სერვერული API
│   │   └── tryon/route.ts     # Virtual Try-On API
│   ├── survey/page.tsx        # მომხმარებელთა კვლევის გვერდი
│   ├── page.tsx               # მთავარი აპლიკაცია
│   └── layout.tsx             # გლობალური სტრუქტურა
