---
name: faber-mockup
description: Populate profile avatars and product mockups with realistic, watermark-free free stock images matched to the person's name/gender and the exact product category. Use when the user types /faber-mockup or asks for realistic placeholder profile or product photos.
---

# Faber Mockup — Context-Matched Free Stock Images

Use `/faber-mockup` whenever building UI mockups, seed records, cards, testimonials, team sections, or e-commerce catalogs that need realistic **profile photos** or **product images** instead of empty gray boxes or unrelated random photos.

## Core Rules

1. **Match Profile Photos to Name & Gender**
   - Pick realistic portraits that reasonably match the person's name and gender presentation (e.g., `Elena Santos` → woman portrait, `Marcus Reyes` → man portrait).
   - If a name is gender-neutral or ambiguous (e.g., `Alex`, `Jordan`, `Sam`, `Taylor`), use a clean neutral portrait or let the user choose — avoid stereotyping.
   - Always include meaningful `alt` text (e.g., `alt="Portrait of Elena Santos"`).
   - Never reuse the exact same portrait URL across multiple visible people on the same screen.

2. **Match Product Images to the Exact Product**
   - Match every item to its actual product category and title (e.g., *"Wireless Mechanical Keyboard"* → mechanical keyboard photo, *"Espresso Machine"* → espresso machine photo).
   - Match aspect ratios to containers (`object-cover`, e.g., `1:1` for avatars/thumbnails, `4:3` or `16:10` for product cards) to prevent stretching or awkward cropping.

3. **Use Free, Watermark-Free Stock Sources**
   - Prefer legitimate, free-to-use stock sources (Unsplash, Pexels, Pixabay) — **never** watermarked stock domains (Shutterstock, Getty, iStock, etc.).
   - When the project uses live API keys, read them from `.env` safely (pair with **`faber-env`**). Never hardcode API keys.
   - Verify URLs load cleanly when possible; if offline or blocked, fall back to clean local assets or initial-based avatars clearly marked as temporary placeholders.

4. **Workflow**
   1. Scan the target components/seed data to list every profile photo and product image slot.
   2. Group slots by gender/presentation (profiles) or category (products).
   3. Assign unique, context-matched, watermark-free image URLs with descriptive `alt` text.
   4. For uploaded/permanent production media, follow **`faber-cloudinary`** policy.
   5. For visual alignment and responsive cropping checks, pair with **`faber-qa-design`**.
