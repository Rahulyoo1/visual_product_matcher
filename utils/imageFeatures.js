/**
 * Image Feature Extraction Utilities
 * Computes visual features from images for similarity matching
 */

class ImageFeatures {
  constructor() {
    this.canvas = document.getElementById("processing-canvas")
    this.ctx = this.canvas.getContext("2d")
  }

  /**
   * Load image from URL or File and extract all features
   * @param {string|File} source - Image URL or File object
   * @returns {Promise<Object>} Features object with avgColor, histogram, and dHash
   */
  async extractFeatures(source) {
    try {
      const img = await this.loadImage(source)

      // Set canvas size for processing
      this.canvas.width = img.width
      this.canvas.height = img.height
      this.ctx.drawImage(img, 0, 0)

      const imageData = this.ctx.getImageData(0, 0, img.width, img.height)

      return {
        avgColor: this.computeAverageColor(imageData),
        histogram: this.computeColorHistogram(imageData),
        dHash: this.computeDHash(img),
      }
    } catch (error) {
      console.error("Feature extraction failed:", error)
      throw new Error("Failed to extract image features")
    }
  }

  /**
   * Load image from various sources
   * @param {string|File} source - Image source
   * @returns {Promise<HTMLImageElement>} Loaded image element
   */
  loadImage(source) {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.crossOrigin = "anonymous" // Handle CORS for external images

      img.onload = () => resolve(img)
      img.onerror = () => reject(new Error("Failed to load image"))

      if (source instanceof File) {
        const reader = new FileReader()
        reader.onload = (e) => (img.src = e.target.result)
        reader.onerror = () => reject(new Error("Failed to read file"))
        reader.readAsDataURL(source)
      } else {
        img.src = source
      }
    })
  }

  /**
   * Compute average RGB color
   * @param {ImageData} imageData - Canvas image data
   * @returns {Array<number>} [R, G, B] values (0-255)
   */
  computeAverageColor(imageData) {
    const { data, width, height } = imageData
    let r = 0,
      g = 0,
      b = 0
    const pixelCount = width * height

    for (let i = 0; i < data.length; i += 4) {
      r += data[i] // Red
      g += data[i + 1] // Green
      b += data[i + 2] // Blue
      // Skip alpha channel (i + 3)
    }

    return [Math.round(r / pixelCount), Math.round(g / pixelCount), Math.round(b / pixelCount)]
  }

  /**
   * Compute color histogram with 4x4x4 bins (64 total)
   * @param {ImageData} imageData - Canvas image data
   * @returns {Array<number>} Histogram bins (normalized 0-1)
   */
  computeColorHistogram(imageData) {
    const { data, width, height } = imageData
    const bins = new Array(64).fill(0) // 4^3 = 64 bins
    const pixelCount = width * height

    for (let i = 0; i < data.length; i += 4) {
      const r = Math.floor(data[i] / 64) // 0-3
      const g = Math.floor(data[i + 1] / 64) // 0-3
      const b = Math.floor(data[i + 2] / 64) // 0-3

      const binIndex = r * 16 + g * 4 + b // Convert to single index
      bins[binIndex]++
    }

    // Normalize to 0-1 range
    return bins.map((count) => count / pixelCount)
  }

  /**
   * Compute difference hash (dHash) for perceptual similarity
   * @param {HTMLImageElement} img - Source image
   * @returns {string} 64-bit hash as binary string
   */
  computeDHash(img) {
    // Resize to 9x8 for dHash (we need 8x8 differences)
    const size = 9
    this.canvas.width = size
    this.canvas.height = 8

    // Draw grayscale version
    this.ctx.drawImage(img, 0, 0, size, 8)
    const imageData = this.ctx.getImageData(0, 0, size, 8)
    const { data } = imageData

    // Convert to grayscale and compute differences
    let hash = ""

    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const currentIndex = (y * size + x) * 4
        const nextIndex = (y * size + (x + 1)) * 4

        // Convert to grayscale using luminance formula
        const currentGray = 0.299 * data[currentIndex] + 0.587 * data[currentIndex + 1] + 0.114 * data[currentIndex + 2]

        const nextGray = 0.299 * data[nextIndex] + 0.587 * data[nextIndex + 1] + 0.114 * data[nextIndex + 2]

        // Compare adjacent pixels
        hash += currentGray > nextGray ? "1" : "0"
      }
    }

    return hash
  }

  /**
   * Compute Hamming distance between two binary strings
   * @param {string} hash1 - First hash
   * @param {string} hash2 - Second hash
   * @returns {number} Hamming distance (0-64)
   */
  hammingDistance(hash1, hash2) {
    if (hash1.length !== hash2.length) {
      throw new Error("Hash lengths must match")
    }

    let distance = 0
    for (let i = 0; i < hash1.length; i++) {
      if (hash1[i] !== hash2[i]) {
        distance++
      }
    }

    return distance
  }

  /**
   * Compute Euclidean distance between color vectors
   * @param {Array<number>} color1 - First color [R, G, B]
   * @param {Array<number>} color2 - Second color [R, G, B]
   * @returns {number} Normalized distance (0-1)
   */
  colorDistance(color1, color2) {
    const dr = color1[0] - color2[0]
    const dg = color1[1] - color2[1]
    const db = color1[2] - color2[2]

    const distance = Math.sqrt(dr * dr + dg * dg + db * db)
    return distance / (255 * Math.sqrt(3)) // Normalize to 0-1
  }

  /**
   * Compute histogram intersection distance
   * @param {Array<number>} hist1 - First histogram
   * @param {Array<number>} hist2 - Second histogram
   * @returns {number} Distance (0-1, lower is more similar)
   */
  histogramDistance(hist1, hist2) {
    let intersection = 0
    let union = 0

    for (let i = 0; i < hist1.length; i++) {
      intersection += Math.min(hist1[i], hist2[i])
      union += Math.max(hist1[i], hist2[i])
    }

    return union > 0 ? 1 - intersection / union : 1
  }
}

// Export for use in other modules
window.ImageFeatures = ImageFeatures
