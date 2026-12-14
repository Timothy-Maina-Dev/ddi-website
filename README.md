# DDI Kenya website

Website for Deep Democracy Institute Kenya. Next.js (App Router), TypeScript, Tailwind CSS. Built from the client's "Proposed Website Layout & Content Plan".

## Run it

Needs Node.js 22.18 or newer.

```
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm test           # contact form rules and rate limiter
npm run typecheck
npm run lint
```

Copy `.env.example` to `.env.local` when you need the contact form or a real site address.

## Add photos

1. Open `docs/PHOTO-LIST.md`. Every photo space has a file name, and the same name shows on the placeholder.
2. Save the photo under that name in `public/images` (jpg, png or webp).
3. Run `npm run images` (it also runs before `dev` and `build`). The placeholder is replaced.

To add a new photo space, add it to `content/images.ts` and use `<ImageSlot id="..." />`.

## Change content

| What | Where |
|---|---|
| Names, board roles, biographies | `content/people.ts` |
| Projects | `content/projects.ts` |
| Forums, classes and other events | `content/events.ts` (moves to "Past events" by itself after the date) |
| Services | `content/services.ts` |
| Vision, mission, values | `content/about.ts` |
| Contact details, social links, menu | `config/site.ts` |
| Colours and fonts | `styles/variables.css`, `app/layout.tsx` |

Dashed "To be supplied" boxes mark missing wording. Those backed by a content file disappear when the text is filled in. The others (news, events, resources, gallery videos, partners, support) are replaced in the page itself.

## To confirm with the client

- Board: the plan lists both a Chairman (Smith Mboya) and a Chairlady (Daisy Nduku).
- Timothy Mwangi was added to the diplomates. The board table and the Humor class poster say Timothy Maina. Same person, or two people?
- Patricia Mwangangi's board title is given as "IT Department".
- Spellings: Jenifer Mwikali, Emanuel Karisa Baya.
- Projects and services are marked in the plan as proposals.
- Partnerships, Get Involved and Donate / Support are recommended in the plan but missing from its main menu, so they sit in the footer and the mobile menu.
- Wording that is ours, not from the plan: the Deep Democracy philosophy paragraph, short page introductions, and the privacy notice.
- Written consent for every portrait and biography, and for recognisable people in photos, especially children.

## Security

**Data held:** none stored. The contact form passes name, email, optional phone and message to the institute's inbox by email.
**Actors:** anonymous visitors, bots, the email provider (Resend), whoever can deploy.
**Crown jewels:** the Resend key, hosting and domain accounts, the institute's inbox.
**Worst realistic day:** a defaced site, or the form used to flood the inbox.
**Entry points:** `POST /api/contact` only. No logins, uploads, payments, database or third-party scripts.

In place:

- Enforced Content-Security-Policy with a fresh nonce per request (`proxy.ts`), so pages render per request rather than being cached as static files
- HSTS, nosniff, frame protection, Referrer-Policy, Permissions-Policy (`next.config.ts`)
- Contact API: same-origin check, size limit, strict schema that rejects unknown fields, honeypot, rate limit, plain-text email, generic errors
- Secrets read only in `config/env.ts`, which cannot be imported by browser code
- `noindex` until `SITE_LIVE=true`

Before production:

- [ ] Set the variables from `.env.example` in the host dashboard, with a send-only Resend key
- [ ] SPF, DKIM and DMARC on the sending domain
- [ ] Add a host firewall rate limit on `/api/contact`. The built-in limiter counts per server instance, and trusts the `x-real-ip` / `x-forwarded-for` header, which is safe only behind a host that sets it (Vercel does)
- [ ] Run `npm audit` and a secret scanner (gitleaks)
- [ ] 2FA on GitHub, hosting, domain and email accounts
- [ ] Client and lawyer review of the privacy notice and Kenya Data Protection Act duties
- [ ] No placeholders left, then `SITE_LIVE=true`
