# Project memory

## Product intent & audience

- Car sales website for Indian customers; owner-provided contact number is central to the product (top bar, hero, floating call button, contact section, WhatsApp button).
- Core features: car listings with real photos, search/filter (name/brand, fuel type, budget slider, sort by price/newest), car detail view with live EMI calculator, and full buying-method coverage: full payment (cash/UPI/cheque/transfer), car loan/EMI, old-car exchange with free valuation form, test drive booking, general enquiry.
- All form submissions persist as leads (name + phone) in a database (Supabase-style client; tables: cars, customer inquiries). 9 cars seeded with prices in lakhs.

## Brand personality & voice

- Trustworthy, approachable dealer tone; Indian-market context (lakhs, UPI, WhatsApp) assumed throughout.

## Visual design & UX direction

- Stack: Vite + React, Tailwind CSS, lucide-react icons, `@/` path alias.
- Key patterns: sticky header with contact bar; hero with prominent call CTA; floating always-visible call + WhatsApp buttons; reusable inquiry form reused across all buying methods; car detail modal with interactive EMI calculator (down payment + loan years → monthly EMI); car card grid with filters.
- Build must compile cleanly and pass typecheck before delivery.

## Decisions, constraints & rationale

- Buy-method flows intentionally cover every purchase path; leads stored in DB rather than email-only.
- WhatsApp chat button included alongside call (number lives in site constants, no duplication).
- Showroom name confirmed by owner as **Sher Cars Sales** — applied to header logo, page title, footer, and email (sales@shercarssales.in).

## Open questions & assumptions

- Showroom address is still a placeholder (Nagpur) — awaiting owner's actual location; email domain assumed.
- Actual car inventory, prices, and photos may need replacing from seeded demo data.