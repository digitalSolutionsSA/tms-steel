# TMS Steel – Image Guide

Place your images in this folder: `public/images/`

| Filename | Description | Where used |
|---|---|---|
| `logo.png` | TMS logo (the one with TMS arc/red text) | Navbar, Footer, browser tab |
| `lsf-building-1.jpg` | LSF building photo (front view from WhatsApp) | About section |
| `lsf-building-2.jpg` | LSF building photo (angle/side view) | Products → LSF Buildings card |
| `steel-door-frame.jpg` | Steel door frames (the tall silver frame photo) | Products → Steel Door Frames card |
| `steel-door.jpg` | Steel door (single panel door photo) | Products → Steel Doors card |
| `combi-door.jpg` | Combi door photo | Products → Combi Doors card |
| `steel-windows.jpg` | Real steel window product photo | Products → Steel Windows card |
| `ibr-roofing.jpg` | Ribbed metal roofing (stock photo, Unsplash) — replace with a real product photo when available | Products → IBR Roof Sheeting card |
| `corrugated-sheets.jpg` | Corrugated sheets photo | Products → Corrugated Sheets card |
| `snap-lock-sheeting.jpg` | Snap lock sheeting photo | Products → Snap Lock Sheeting card |
| `lsf-truss.jpg` | LSF truss photo (the triangular roof structure) | Products → LSF Roof Trusses card |
| `lsf-wall-2.jpg` | LSF wall frame construction photo (2-storey, real photo) | Products → LSF Wall Frames card |
| `lsf-wall-1.jpg` | LSF wall frame render (single unit) | Spare / not currently used |
| `lsf-frame.jpg` | LSF roof truss render | Spare / not currently used |
| `electric-box.jpg` | Multiple steel electric boxes, unpainted | Products → Electric Boxes card |
| `electric-box-powder.jpg` | Electric box, powder coated finish | Products → Powder Coating card |
| `container-office.jpg` | Container converted into a site office, on delivery truck | Products → Container Conversions card |

## Tips
- JPG is fine. Keep files under 500KB each for fast loading.
- Minimum recommended size: 800×600px
- The site will show a placeholder with the filename if an image is missing — so you can add images one by one.
- `steel-door.jpg` and `steel-door-frame.jpg` had their checkerboard "transparent" background (baked into the JPEG from an earlier background-removal export) cleaned to solid white.
- Product cards use `objectFit: 'cover'` by default; a few (door/box product cutouts on white) are set to `objectFit: 'contain'` in `Products.tsx` so tall/narrow photos aren't cropped.
