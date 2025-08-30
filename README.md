# Visual Product Matcher

A client-side web application that finds visually similar products using advanced image processing and computer vision techniques.

## How It Works

The app uses a multi-faceted similarity algorithm combining:

**Visual Features:**
- **Average Color Analysis** - Computes dominant RGB values for color-based matching
- **Color Histogram** - Creates 4×4×4 color distribution bins for texture analysis  
- **Perceptual Hash (dHash)** - Generates 64-bit fingerprints for structural similarity

**Similarity Scoring:**
- Combines features using weighted formula: `0.4×hash + 0.4×histogram + 0.2×color`
- Normalizes to 0-100% similarity scores
- Caches computations for real-time filtering

**Performance:**
- Background feature precomputation using `requestIdleCallback`
- Canvas-based image processing with CORS handling
- Debounced inputs and lazy loading for smooth UX

## Dataset

Contains 52 diverse products across categories (Shoes, Clothing, Accessories) with placeholder images. Products include metadata for price-based sorting and category filtering.

## Replacing Products with Local Images

To use your own product catalog with local images:

### 1. Add Your Images
- Place your product images in the `public/` folder
- Use common formats: `.jpg`, `.png`, `.webp`
- Recommended size: 300x300px or larger (square aspect ratio works best)
- Name files descriptively: `red-sneakers.jpg`, `blue-jacket.png`, etc.

### 2. Update Product Data
Edit the `products` array in `app/page.tsx`:

\`\`\`javascript
const products = [
  {
    id: 1,
    name: "Your Product Name",
    category: "shoes", // or "clothing", "accessories", etc.
    price: 99.99,
    image: "/your-image-filename.jpg", // Path relative to public folder
  },
  // Add more products...
]
\`\`\`

### 3. Image Requirements
- **Format**: JPG, PNG, WebP, or GIF
- **Size**: Minimum 200x200px (larger is better for accuracy)
- **Quality**: Clear, well-lit product photos work best
- **Background**: Consistent backgrounds improve matching accuracy
- **CORS**: Local images automatically work without CORS issues

### 4. Categories
Use consistent category names for filtering:
- `"shoes"` - Footwear, sneakers, boots, sandals
- `"clothing"` - Shirts, jackets, pants, dresses
- `"accessories"` - Bags, jewelry, watches, belts
- Or create your own categories

### 5. Testing Your Changes
1. Save your changes to `app/page.tsx`
2. Refresh the browser
3. Your new products should appear in the catalog
4. Upload a test image to verify similarity matching works

### Example Product Entry
\`\`\`javascript
{
  id: 9,
  name: "Vintage Leather Jacket",
  category: "clothing",
  price: 249.99,
  image: "/vintage-leather-jacket.jpg",
}
\`\`\`


## Running Locally

1. Clone or download the project files
2. Open `index.html` in a modern web browser
3. Upload an image or paste an image URL to start matching

**No build tools or server required** - runs entirely client-side.


## Browser Support

Requires modern browser with Canvas API, File API, and ES6+ support. Tested on Chrome 90+, Firefox 88+, Safari 14+.
