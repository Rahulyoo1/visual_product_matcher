/**
 * Similarity Computation Utilities
 * Combines multiple visual features to compute overall similarity scores
 */

// Import or declare ImageFeatures here
class ImageFeatures {
  hammingDistance(hash1, hash2) {
    let distance = 0
    for (let i = 0; i < hash1.length; i++) {
      if (hash1[i] !== hash2[i]) {
        distance++
      }
    }
    return distance
  }

  histogramDistance(hist1, hist2) {
    let distance = 0
    for (let i = 0; i < hist1.length; i++) {
      distance += Math.abs(hist1[i] - hist2[i])
    }
    return distance / hist1.length
  }

  colorDistance(color1, color2) {
    const rDiff = color1[0] - color2[0]
    const gDiff = color1[1] - color2[1]
    const bDiff = color1[2] - color2[2]
    return Math.sqrt(rDiff * rDiff + gDiff * gDiff + bDiff * bDiff) / Math.sqrt(255 * 255 + 255 * 255 + 255 * 255)
  }
}

class SimilarityCalculator {
  constructor() {
    this.imageFeatures = new ImageFeatures()

    // Weights for combining different similarity metrics
    this.weights = {
      hamming: 0.4, // Perceptual hash similarity
      histogram: 0.4, // Color distribution similarity
      avgColor: 0.2, // Average color similarity
    }
  }

  /**
   * Compute overall similarity score between two feature sets
   * @param {Object} features1 - First image features
   * @param {Object} features2 - Second image features
   * @returns {number} Similarity score (0-100)
   */
  computeSimilarity(features1, features2) {
    try {
      // Compute individual similarity scores
      const hammingSimilarity = this.computeHashSimilarity(features1.dHash, features2.dHash)

      const histogramSimilarity = this.computeHistogramSimilarity(features1.histogram, features2.histogram)

      const colorSimilarity = this.computeColorSimilarity(features1.avgColor, features2.avgColor)

      // Combine scores using weighted average
      const combinedScore =
        this.weights.hamming * hammingSimilarity +
        this.weights.histogram * histogramSimilarity +
        this.weights.avgColor * colorSimilarity

      // Convert to 0-100 scale and round
      return Math.round(combinedScore * 100)
    } catch (error) {
      console.error("Similarity computation failed:", error)
      return 0
    }
  }

  /**
   * Compute similarity based on perceptual hash
   * @param {string} hash1 - First dHash
   * @param {string} hash2 - Second dHash
   * @returns {number} Similarity (0-1, higher is more similar)
   */
  computeHashSimilarity(hash1, hash2) {
    const hammingDist = this.imageFeatures.hammingDistance(hash1, hash2)
    const maxDistance = hash1.length // 64 for dHash

    // Convert distance to similarity (invert and normalize)
    return 1 - hammingDist / maxDistance
  }

  /**
   * Compute similarity based on color histograms
   * @param {Array<number>} hist1 - First histogram
   * @param {Array<number>} hist2 - Second histogram
   * @returns {number} Similarity (0-1, higher is more similar)
   */
  computeHistogramSimilarity(hist1, hist2) {
    const distance = this.imageFeatures.histogramDistance(hist1, hist2)
    return 1 - distance // Convert distance to similarity
  }

  /**
   * Compute similarity based on average colors
   * @param {Array<number>} color1 - First average color [R, G, B]
   * @param {Array<number>} color2 - Second average color [R, G, B]
   * @returns {number} Similarity (0-1, higher is more similar)
   */
  computeColorSimilarity(color1, color2) {
    const distance = this.imageFeatures.colorDistance(color1, color2)
    return 1 - distance // Convert distance to similarity
  }

  /**
   * Batch compute similarities between query and multiple products
   * @param {Object} queryFeatures - Query image features
   * @param {Array<Object>} productFeatures - Array of product feature objects
   * @param {Function} progressCallback - Optional progress callback
   * @returns {Promise<Array<Object>>} Products with similarity scores
   */
  async computeBatchSimilarities(queryFeatures, productFeatures, progressCallback) {
    const results = []
    const total = productFeatures.length

    for (let i = 0; i < total; i++) {
      const product = productFeatures[i]

      if (product.features) {
        const similarity = this.computeSimilarity(queryFeatures, product.features)
        results.push({
          ...product,
          similarity,
        })
      } else {
        // If features not computed yet, add with 0 similarity
        results.push({
          ...product,
          similarity: 0,
        })
      }

      // Report progress
      if (progressCallback) {
        progressCallback((i + 1) / total)
      }

      // Yield control to prevent blocking UI
      if (i % 10 === 0) {
        await new Promise((resolve) => setTimeout(resolve, 0))
      }
    }

    return results
  }

  /**
   * Filter and sort products by similarity
   * @param {Array<Object>} products - Products with similarity scores
   * @param {number} threshold - Minimum similarity threshold (0-100)
   * @param {string} sortBy - Sort criteria ('similarity', 'category', 'price')
   * @param {string} searchTerm - Optional search term for filtering
   * @returns {Array<Object>} Filtered and sorted products
   */
  filterAndSort(products, threshold = 0, sortBy = "similarity", searchTerm = "") {
    let filtered = products

    // Filter by similarity threshold
    if (threshold > 0) {
      filtered = filtered.filter((product) => product.similarity >= threshold)
    }

    // Filter by search term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim()
      filtered = filtered.filter(
        (product) => product.name.toLowerCase().includes(term) || product.category.toLowerCase().includes(term),
      )
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "similarity":
          return b.similarity - a.similarity // Descending
        case "category":
          return a.category.localeCompare(b.category)
        case "price":
          return (a.price || 0) - (b.price || 0) // Ascending
        default:
          return 0
      }
    })

    return filtered
  }

  /**
   * Get similarity color for UI display
   * @param {number} similarity - Similarity score (0-100)
   * @returns {string} CSS color value
   */
  getSimilarityColor(similarity) {
    if (similarity >= 80) return "#059669" // Green
    if (similarity >= 60) return "#d97706" // Orange
    if (similarity >= 40) return "#dc2626" // Red
    return "#64748b" // Gray
  }

  /**
   * Get similarity label for accessibility
   * @param {number} similarity - Similarity score (0-100)
   * @returns {string} Human-readable similarity level
   */
  getSimilarityLabel(similarity) {
    if (similarity >= 80) return "Very Similar"
    if (similarity >= 60) return "Similar"
    if (similarity >= 40) return "Somewhat Similar"
    return "Different"
  }
}

// Export for use in other modules
window.SimilarityCalculator = SimilarityCalculator
