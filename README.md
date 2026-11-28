# ImportNow website recreation

A practice recreation of the ImportNow concept site (https://importnow-concept.vercel.app/#home), built for a hiring assignment. It is a close recreation, not an exact copy, and it is not the official ImportNow site.

Live demo: https://importnow-recreation-shashidhar-reddy.vercel.app/

## What it has
- Home page with hero, services, how-it-works, FAQ and a quote form
- A 3D globe (three.js) with shipping routes from Shanghai, Yiwu and Guangzhou to India
- A scroll-driven 3D port and ship voyage with a 6-step tracker (Shanghai to Chennai)
- A blog page with category filters and an article view (sample text)
- Responsive layout. On phones the steps collapse to numbered buttons with one compact card, so the ship stays visible.

## Run it
Static site, no build step.

    python3 -m http.server 8000

Then open http://localhost:8000.

## Files
- index.html, css/site.css, js/main.js: page, styling, nav, FAQ, quote form
- js/globe.js: three.js Earth and routes
- js/voyage.js: scroll-driven port and ship scene
- blog.html, js/blog.js, js/posts.js: blog list and articles (hash routing)
- vendor/: local copies of three.js, Water.js and the Earth textures (no CDN needed)

## Notes and differences from the reference
- The ship, cranes and containers are built from simple shapes in code, so they are simpler than the reference models.
- The quote form has no backend. On submit it opens a WhatsApp link with a prefilled message.
- Blog article text is sample copy.
- Built with an AI assistant (Instinct) using HTML, CSS, JavaScript and three.js. Hosted on Vercel's free plan.
