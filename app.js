/**
 * Visual Product Matcher - Main Application
 * Handles UI interactions, state management, and orchestrates image processing
 */

// Declare ImageFeatures and SimilarityCalculator classes or import them
class ImageFeatures {
  async extractFeatures(image) {
    // Placeholder for feature extraction logic
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          /* features */
        })
      }, 1000)
    })
  }
}

class SimilarityCalculator {
  async computeBatchSimilarities(queryFeatures, productsWithFeatures, progressCallback) {
    // Placeholder for similarity computation logic
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(productsWithFeatures.map((product) => ({ ...product, similarity: 85 })))
      }, 1000)
    })
  }

  filterAndSort(products, similarityThreshold, sortBy, searchTerm) {
    // Placeholder for filtering and sorting logic
    return products.filter((product) => product.similarity >= similarityThreshold)
  }

  getSimilarityColor(similarity) {
    // Placeholder for similarity color logic
    return similarity >= 80 ? "green" : "red"
  }

  getSimilarityLabel(similarity) {
    // Placeholder for similarity label logic
    return similarity >= 80 ? "High Similarity" : "Low Similarity"
  }
}

class VisualProductMatcher {
  constructor() {
    // Initialize utilities
    this.imageFeatures = new ImageFeatures()
    this.similarityCalculator = new SimilarityCalculator()

    // Application state
    this.state = {
      queryImage: null,
      queryFeatures: null,
      products: [],
      productFeatures: new Map(), // Cache for computed features
      filteredProducts: [],
      isProcessing: false,
      filters: {
        similarity: 70,
        sortBy: "similarity",
        searchTerm: "",
      },
    }

    // DOM elements
    this.elements = {
      fileInput: document.getElementById("file-input"),
      urlInput: document.getElementById("url-input"),
      loadUrlBtn: document.getElementById("load-url-btn"),
      clearBtn: document.getElementById("clear-btn"),
      retryBtn: document.getElementById("retry-btn"),

      previewPlaceholder: document.getElementById("preview-placeholder"),
      previewLoading: document.getElementById("preview-loading"),
      previewImage: document.getElementById("preview-image"),
      previewError: document.getElementById("preview-error"),
      queryImage: document.getElementById("query-image"),

      similaritySlider: document.getElementById("similarity-slider"),
      similarityInput: document.getElementById("similarity-input"),
      similarityValue: document.getElementById("similarity-value"),
      sortSelect: document.getElementById("sort-select"),
      searchInput: document.getElementById("search-input"),

      progressBar: document.getElementById("progress-bar"),
      resultsLoading: document.getElementById("results-loading"),
      resultsEmpty: document.getElementById("results-empty"),
      resultsGrid: document.getElementById("results-grid"),
    }

    this.init()
  }

  /**
   * Initialize the application
   */
  async init() {
    this.bindEvents()
    await this.loadProducts()
    this.precomputeProductFeatures()
  }

  /**
   * Bind event listeners
   */
  bindEvents() {
    // Image input events
    this.elements.fileInput.addEventListener("change", (e) => {
      if (e.target.files[0]) {
        this.handleImageUpload(e.target.files[0])
      }
    })

    this.elements.loadUrlBtn.addEventListener("click", () => {
      const url = this.elements.urlInput.value.trim()
      if (url) {
        this.handleImageUrl(url)
      }
    })

    this.elements.urlInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.elements.loadUrlBtn.click()
      }
    })

    this.elements.clearBtn.addEventListener("click", () => {
      this.clearQuery()
    })

    this.elements.retryBtn.addEventListener("click", () => {
      this.retryImageLoad()
    })

    // Filter controls
    this.elements.similaritySlider.addEventListener("input", (e) => {
      this.updateSimilarityFilter(Number.parseInt(e.target.value))
    })

    this.elements.similarityInput.addEventListener("input", (e) => {
      const value = Math.max(0, Math.min(100, Number.parseInt(e.target.value) || 0))
      this.updateSimilarityFilter(value)
    })

    this.elements.sortSelect.addEventListener("change", (e) => {
      this.updateSortFilter(e.target.value)
    })

    // Debounced search input
    let searchTimeout
    this.elements.searchInput.addEventListener("input", (e) => {
      clearTimeout(searchTimeout)
      searchTimeout = setTimeout(() => {
        this.updateSearchFilter(e.target.value)
      }, 300)
    })
  }

  /**
   * Load product catalog from JSON
   */
  async loadProducts() {
    try {
      const response = await fetch("data/products.json")
      if (!response.ok) {
        throw new Error("Failed to load product catalog")
      }

      this.state.products = await response.json()
      console.log(`Loaded ${this.state.products.length} products`)
    } catch (error) {
      console.error("Error loading products:", error)
      this.showError("Failed to load product catalog")
    }
  }

  /**
   * Precompute features for all products in the background
   */
  async precomputeProductFeatures() {
    if (this.state.products.length === 0) return

    console.log("Precomputing product features...")

    // Use requestIdleCallback for background processing
    const processProducts = async () => {
      for (let i = 0; i < this.state.products.length; i++) {
        const product = this.state.products[i]

        if (!this.state.productFeatures.has(product.id)) {
          try {
            const features = await this.imageFeatures.extractFeatures(product.image)
            this.state.productFeatures.set(product.id, features)

            // Yield control periodically
            if (i % 5 === 0) {
              await new Promise((resolve) => setTimeout(resolve, 0))
            }
          } catch (error) {
            console.warn(`Failed to extract features for product ${product.id}:`, error)
          }
        }
      }

      console.log("Product feature precomputation complete")
    }

    // Start background processing
    if ("requestIdleCallback" in window) {
      requestIdleCallback(processProducts)
    } else {
      setTimeout(processProducts, 100)
    }
  }

  /**
   * Handle file upload
   */
  async handleImageUpload(file) {
    if (!file.type.startsWith("image/")) {
      this.showError("Please select a valid image file")
      return
    }

    this.showPreviewLoading()

    try {
      // Create object URL for preview
      const imageUrl = URL.createObjectURL(file)
      this.state.queryImage = imageUrl

      // Extract features
      this.state.queryFeatures = await this.imageFeatures.extractFeatures(file)

      this.showPreviewImage(imageUrl)
      this.computeSimilarities()
    } catch (error) {
      console.error("Upload error:", error)
      this.showError("Failed to process uploaded image")
    }
  }

  /**
   * Handle image URL input
   */
  async handleImageUrl(url) {
    this.showPreviewLoading()

    try {
      // Validate URL format
      new URL(url)

      this.state.queryImage = url
      this.state.queryFeatures = await this.imageFeatures.extractFeatures(url)

      this.showPreviewImage(url)
      this.computeSimilarities()
    } catch (error) {
      console.error("URL load error:", error)
      this.showError("Failed to load image from URL. Try downloading and uploading the image instead.")
    }
  }

  /**
   * Compute similarities between query and all products
   */
  async computeSimilarities() {
    if (!this.state.queryFeatures) return

    this.showProgressBar()

    try {
      // Prepare products with features
      const productsWithFeatures = this.state.products.map((product) => ({
        ...product,
        features: this.state.productFeatures.get(product.id),
      }))

      // Compute similarities
      const results = await this.similarityCalculator.computeBatchSimilarities(
        this.state.queryFeatures,
        productsWithFeatures,
        (progress) => this.updateProgress(progress),
      )

      this.state.filteredProducts = results
      this.hideProgressBar()
      this.applyFiltersAndRender()
    } catch (error) {
      console.error("Similarity computation error:", error)
      this.hideProgressBar()
      this.showError("Failed to compute similarities")
    }
  }

  /**
   * Apply current filters and render results
   */
  applyFiltersAndRender() {
    const filtered = this.similarityCalculator.filterAndSort(
      this.state.filteredProducts,
      this.state.filters.similarity,
      this.state.filters.sortBy,
      this.state.filters.searchTerm,
    )

    this.renderResults(filtered)
  }

  /**
   * Update similarity threshold filter
   */
  updateSimilarityFilter(value) {
    this.state.filters.similarity = value
    this.elements.similaritySlider.value = value
    this.elements.similarityInput.value = value
    this.elements.similarityValue.textContent = value

    if (this.state.filteredProducts.length > 0) {
      this.applyFiltersAndRender()
    }
  }

  /**
   * Update sort filter
   */
  updateSortFilter(sortBy) {
    this.state.filters.sortBy = sortBy

    if (this.state.filteredProducts.length > 0) {
      this.applyFiltersAndRender()
    }
  }

  /**
   * Update search filter
   */
  updateSearchFilter(searchTerm) {
    this.state.filters.searchTerm = searchTerm

    if (this.state.filteredProducts.length > 0) {
      this.applyFiltersAndRender()
    }
  }

  /**
   * Clear query and reset UI
   */
  clearQuery() {
    // Clean up object URL if it exists
    if (this.state.queryImage && this.state.queryImage.startsWith("blob:")) {
      URL.revokeObjectURL(this.state.queryImage)
    }

    this.state.queryImage = null
    this.state.queryFeatures = null
    this.state.filteredProducts = []

    this.elements.fileInput.value = ""
    this.elements.urlInput.value = ""

    this.showPreviewPlaceholder()
    this.clearResults()
  }

  /**
   * Retry loading the current image
   */
  retryImageLoad() {
    if (this.elements.urlInput.value.trim()) {
      this.handleImageUrl(this.elements.urlInput.value.trim())
    }
  }

  /**
   * Show preview placeholder state
   */
  showPreviewPlaceholder() {
    this.hideAllPreviewStates()
    this.elements.previewPlaceholder.classList.remove("hidden")
  }

  /**
   * Show preview loading state
   */
  showPreviewLoading() {
    this.hideAllPreviewStates()
    this.elements.previewLoading.classList.remove("hidden")
  }

  /**
   * Show preview image
   */
  showPreviewImage(imageUrl) {
    this.hideAllPreviewStates()
    this.elements.queryImage.src = imageUrl
    this.elements.previewImage.classList.remove("hidden")
  }

  /**
   * Show preview error state
   */
  showError(message) {
    this.hideAllPreviewStates()
    this.elements.previewError.querySelector(".error-message").textContent = message
    this.elements.previewError.classList.remove("hidden")
  }

  /**
   * Hide all preview states
   */
  hideAllPreviewStates() {
    this.elements.previewPlaceholder.classList.add("hidden")
    this.elements.previewLoading.classList.add("hidden")
    this.elements.previewImage.classList.add("hidden")
    this.elements.previewError.classList.add("hidden")
  }

  /**
   * Show progress bar
   */
  showProgressBar() {
    this.elements.progressBar.classList.remove("hidden")
    this.updateProgress(0)
  }

  /**
   * Update progress bar
   */
  updateProgress(progress) {
    const percentage = Math.round(progress * 100)
    const fill = this.elements.progressBar.querySelector(".progress-bar__fill")
    fill.style.width = `${percentage}%`
  }

  /**
   * Hide progress bar
   */
  hideProgressBar() {
    this.elements.progressBar.classList.add("hidden")
  }

  /**
   * Render results grid
   */
  renderResults(products) {
    this.hideAllResultStates()

    if (products.length === 0) {
      this.elements.resultsEmpty.classList.remove("hidden")
      return
    }

    this.elements.resultsGrid.innerHTML = ""

    products.forEach((product) => {
      const card = this.createProductCard(product)
      this.elements.resultsGrid.appendChild(card)
    })
  }

  /**
   * Create product card element
   */
  createProductCard(product) {
    const card = document.createElement("div")
    card.className = "product-card"

    const similarity = product.similarity || 0
    const similarityColor = this.similarityCalculator.getSimilarityColor(similarity)
    const similarityLabel = this.similarityCalculator.getSimilarityLabel(similarity)

    card.innerHTML = `
      <div class="product-card__image">
        <img 
          src="${product.image}" 
          alt="${product.name}"
          class="product-card__img loading"
          loading="lazy"
        >
      </div>
      <div class="product-card__content">
        <h3 class="product-card__name">${product.name}</h3>
        <div class="product-card__meta">
          <span class="product-card__category">${product.category}</span>
          ${product.price ? `<span class="product-card__price">$${(product.price / 100).toFixed(2)}</span>` : ""}
        </div>
        <div class="product-card__similarity">
          <span class="similarity-score" style="color: ${similarityColor}">
            ${similarity}%
          </span>
          <div class="similarity-bar">
            <div 
              class="similarity-bar__fill" 
              style="width: ${similarity}%; background-color: ${similarityColor};"
            ></div>
          </div>
          <span class="sr-only">${similarityLabel}</span>
        </div>
      </div>
    `

    // Handle image loading
    const img = card.querySelector(".product-card__img")
    img.addEventListener("load", () => {
      img.classList.remove("loading")
    })

    img.addEventListener("error", () => {
      img.src = "/product-placeholder.png"
      img.classList.remove("loading")
    })

    return card
  }

  /**
   * Clear results display
   */
  clearResults() {
    this.hideAllResultStates()
    this.elements.resultsGrid.innerHTML = ""
  }

  /**
   * Hide all result states
   */
  hideAllResultStates() {
    this.elements.resultsLoading.classList.add("hidden")
    this.elements.resultsEmpty.classList.add("hidden")
  }
}

// Initialize application when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new VisualProductMatcher()
})
