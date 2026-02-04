# Growth Systems Bundle - Landing Page

Sales landing page for the Growth Systems Bundle.

## Files

- `index.html` - Main landing page (all 12 sections)
- `styles.css` - Dark theme styling with responsive breakpoints
- `script.js` - Accordion, smooth scroll, header effects
- `assets/` - Images (add og-image.png for social sharing)

## Deployment

### Option 1: Replit (Recommended)

1. Push to GitHub
2. Import repo into Replit
3. Replit will serve static files automatically
4. Add Stripe integration via Replit's secrets/environment

### Option 2: Any Static Host

Works on Netlify, Vercel, GitHub Pages, or any static file server.

## Stripe Integration

The buy button (`#buy-button`) has a placeholder click handler in `script.js`.

To integrate Stripe Checkout:

```javascript
// Replace the placeholder in script.js with:
const stripe = Stripe('your_publishable_key');

buyButton.addEventListener('click', async function(e) {
    e.preventDefault();

    const response = await fetch('/create-checkout-session', {
        method: 'POST',
    });

    const session = await response.json();
    await stripe.redirectToCheckout({ sessionId: session.id });
});
```

For Replit, use the Stripe extension or create a simple backend endpoint.

## Design Specs

- **Theme:** Dark (#0a0a0a background)
- **Accent:** Green (#22c55e)
- **Fonts:** Inter (sans) + JetBrains Mono (code)
- **Responsive:** Breakpoints at 600px, 768px, 900px

## Social Sharing

Add `assets/og-image.png` (1200x630px recommended) for proper social media previews.
