"use client"

import type React from "react"

import { useState, useRef, useCallback, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"

// Product data
const products = [
 {
    id: 1,
    name: "Classic White Sneakers",
    category: "shoes",
    price: 7499,
    image: "/white-sneakers.png",
  },
  {
    id: 2,
    name: "Black Leather Boots",
    category: "shoes",
    price: 16599,
    image: "/black-leather-boots.png",
  },
  {
    id: 3,
    name: "Pink Running Shoes",
    category: "shoes",
    price: 9979,
    image: "/pink-running-shoes.png",
  },
  // Clothing
  {
    id: 4,
    name: "Blue Denim Jacket",
    category: "clothing",
    price: 10799,
    image: "/blue-denim-jacket.png",
  },
  {
    id: 5,
    name: "Red Cotton T-Shirt",
    category: "clothing",
    price: 2499,
    image: "/red-cotton-tshirt.png",
  },
  {
    id: 6,
    name: "Navy Blue Hoodie",
    category: "clothing",
    price: 5819,
    image: "/navy-blue-hoodie.png",
  },
  // Accessories
  {
    id: 7,
    name: "Brown Leather Handbag",
    category: "accessories",
    price: 13299,
    image: "/brown-leather-handbag.png",
  },
  {
    id: 8,
    name: "Green Canvas Backpack",
    category: "accessories",
    price: 6649,
    image: "/green-canvas-backpack.png",
  },
  // New Products - More Shoes
  {
    id: 9,
    name: "Black High-Top Sneakers",
    category: "shoes",
    price: 8299,
    image: "/black-high-top-sneakers.png",
  },
  {
    id: 10,
    name: "Brown Oxford Dress Shoes",
    category: "shoes",
    price: 14999,
    image: "/brown-oxford-dress-shoes.png",
  },
  {
    id: 11,
    name: "White Canvas Shoes",
    category: "shoes",
    price: 4999,
    image: "/white-canvas-shoes.png",
  },
  {
    id: 12,
    name: "Red Basketball Shoes",
    category: "shoes",
    price: 11999,
    image: "/red-basketball-shoes.png",
  },
  {
    id: 13,
    name: "Blue Running Shoes",
    category: "shoes",
    price: 9499,
    image: "/blue-running-shoes.png",
  },
  {
    id: 14,
    name: "Gray Hiking Boots",
    category: "shoes",
    price: 18999,
    image: "/gray-hiking-boots.png",
  },
  {
    id: 15,
    name: "Yellow Rain Boots",
    category: "shoes",
    price: 3999,
    image: "/yellow-rain-boots.png",
  },
  // More Clothing
  {
    id: 16,
    name: "Black Leather Jacket",
    category: "clothing",
    price: 19999,
    image: "/black-leather-jacket.png",
  },
  {
    id: 17,
    name: "White Button-Up Shirt",
    category: "clothing",
    price: 3999,
    image: "/white-button-up-shirt.png",
  },
  {
    id: 18,
    name: "Green Cargo Pants",
    category: "clothing",
    price: 6999,
    image: "/green-cargo-pants.png",
  },
  {
    id: 19,
    name: "Purple Sweater",
    category: "clothing",
    price: 4999,
    image: "/purple-sweater.png",
  },
  {
    id: 20,
    name: "Gray Sweatpants",
    category: "clothing",
    price: 3499,
    image: "/gray-sweatpants.png",
  },
  {
    id: 21,
    name: "Yellow Summer Dress",
    category: "clothing",
    price: 7999,
    image: "/yellow-summer-dress.png",
  },
  {
    id: 22,
    name: "Blue Jeans",
    category: "clothing",
    price: 5999,
    image: "/classic-blue-jeans.png",
  },
  {
    id: 23,
    name: "Black Blazer",
    category: "clothing",
    price: 12999,
    image: "/black-blazer.png",
  },
  {
    id: 24,
    name: "Red Polo Shirt",
    category: "clothing",
    price: 3999,
    image: "/red-polo-shirt.png",
  },
  {
    id: 25,
    name: "Orange Tank Top",
    category: "clothing",
    price: 1999,
    image: "/orange-tank-top.png",
  },
  // More Accessories
  {
    id: 26,
    name: "Silver Watch",
    category: "accessories",
    price: 24999,
    image: "/silver-wristwatch.png",
  },
  {
    id: 27,
    name: "Black Sunglasses",
    category: "accessories",
    price: 8999,
    image: "/black-sunglasses.png",
  },
  {
    id: 28,
    name: "Red Baseball Cap",
    category: "accessories",
    price: 2999,
    image: "/red-baseball-cap.png",
  },
  {
    id: 29,
    name: "Blue Scarf",
    category: "accessories",
    price: 3499,
    image: "/blue-scarf.png",
  },
  {
    id: 30,
    name: "Black Belt",
    category: "accessories",
    price: 4999,
    image: "/black-leather-belt.png",
  },
  {
    id: 31,
    name: "Gold Necklace",
    category: "accessories",
    price: 15999,
    image: "/gold-necklace.png",
  },
  {
    id: 32,
    name: "Pink Purse",
    category: "accessories",
    price: 9999,
    image: "/pink-purse.png",
  },
  {
    id: 33,
    name: "Gray Wallet",
    category: "accessories",
    price: 3999,
    image: "/gray-wallet.png",
  },
  // Electronics
  {
    id: 34,
    name: "Black Smartphone",
    category: "electronics",
    price: 49999,
    image: "/black-smartphone.png",
  },
  {
    id: 35,
    name: "White Headphones",
    category: "electronics",
    price: 12999,
    image: "/white-headphones.png",
  },
  {
    id: 36,
    name: "Silver Laptop",
    category: "electronics",
    price: 89999,
    image: "/silver-laptop.png",
  },
  {
    id: 37,
    name: "Blue Bluetooth Speaker",
    category: "electronics",
    price: 7999,
    image: "/blue-bluetooth-speaker.png",
  },
  {
    id: 38,
    name: "Black Gaming Mouse",
    category: "electronics",
    price: 4999,
    image: "/black-gaming-mouse.png",
  },
  {
    id: 39,
    name: "White Tablet",
    category: "electronics",
    price: 29999,
    image: "/white-tablet.png",
  },
  // Home & Kitchen
  {
    id: 40,
    name: "Red Coffee Mug",
    category: "home",
    price: 999,
    image: "/red-coffee-mug.png",
  },
  {
    id: 41,
    name: "White Ceramic Vase",
    category: "home",
    price: 3999,
    image: "/white-ceramic-vase.png",
  },
  {
    id: 42,
    name: "Blue Throw Pillow",
    category: "home",
    price: 1999,
    image: "/blue-throw-pillow.png",
  },
  {
    id: 43,
    name: "Green Plant Pot",
    category: "home",
    price: 1499,
    image: "/green-plant-pot.png",
  },
  {
    id: 44,
    name: "Black Picture Frame",
    category: "home",
    price: 2499,
    image: "/black-picture-frame.png",
  },
  {
    id: 45,
    name: "Yellow Table Lamp",
    category: "home",
    price: 5999,
    image: "/yellow-table-lamp.png",
  },
  // Sports & Fitness
  {
    id: 46,
    name: "Blue Yoga Mat",
    category: "sports",
    price: 2999,
    image: "/blue-yoga-mat.png",
  },
  {
    id: 47,
    name: "Red Water Bottle",
    category: "sports",
    price: 1499,
    image: "/red-water-bottle.png",
  },
  {
    id: 48,
    name: "Black Dumbbells",
    category: "sports",
    price: 8999,
    image: "/black-dumbbells.png",
  },
  {
    id: 49,
    name: "Green Tennis Ball",
    category: "sports",
    price: 299,
    image: "/green-tennis-ball.png",
  },
  {
    id: 50,
    name: "Orange Basketball",
    category: "sports",
    price: 1999,
    image: "/orange-basketball.png",
  },
  // Books & Stationery
  {
    id: 51,
    name: "Blue Notebook",
    category: "books",
    price: 799,
    image: "/blue-notebook.png",
  },
  {
    id: 52,
    name: "Black Pen Set",
    category: "books",
    price: 1999,
    image: "/black-pen-set.png",
  },
]

// Image processing utilities
const extractImageFeatures = async (imageElement: HTMLImageElement) => {
  const canvas = document.createElement("canvas")
  const ctx = canvas.getContext("2d")!

  canvas.width = 64
  canvas.height = 64
  ctx.drawImage(imageElement, 0, 0, 64, 64)

  const imageData = ctx.getImageData(0, 0, 64, 64)
  const data = imageData.data

  // Calculate average color
  let r = 0,
    g = 0,
    b = 0
  for (let i = 0; i < data.length; i += 4) {
    r += data[i]
    g += data[i + 1]
    b += data[i + 2]
  }
  const pixelCount = data.length / 4
  const avgColor = [r / pixelCount, g / pixelCount, b / pixelCount]

  // Calculate color histogram (simplified 4x4x4)
  const histogram = new Array(64).fill(0)
  for (let i = 0; i < data.length; i += 4) {
    const rBin = Math.floor((data[i] / 255) * 3.99)
    const gBin = Math.floor((data[i + 1] / 255) * 3.99)
    const bBin = Math.floor((data[i + 2] / 255) * 3.99)
    const binIndex = rBin * 16 + gBin * 4 + bBin
    histogram[binIndex]++
  }

  // Normalize histogram
  const normalizedHistogram = histogram.map((val) => val / pixelCount)

  // Calculate perceptual hash (simplified)
  const grayData = []
  for (let i = 0; i < data.length; i += 4) {
    const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
    grayData.push(gray)
  }

  const hash = []
  for (let i = 0; i < 63; i++) {
    hash.push(grayData[i] > grayData[i + 1] ? 1 : 0)
  }

  return { avgColor, histogram: normalizedHistogram, hash }
}

const calculateSimilarity = (features1: any, features2: any) => {
  // Color similarity (Euclidean distance)
  const colorDist = Math.sqrt(
    Math.pow(features1.avgColor[0] - features2.avgColor[0], 2) +
      Math.pow(features1.avgColor[1] - features2.avgColor[1], 2) +
      Math.pow(features1.avgColor[2] - features2.avgColor[2], 2),
  )
  const colorSimilarity = Math.max(0, 1 - colorDist / 441.67) // Max distance is sqrt(255^2 * 3)

  // Histogram similarity (Chi-squared)
  let chiSquared = 0
  for (let i = 0; i < features1.histogram.length; i++) {
    const sum = features1.histogram[i] + features2.histogram[i]
    if (sum > 0) {
      const diff = features1.histogram[i] - features2.histogram[i]
      chiSquared += (diff * diff) / sum
    }
  }
  const histogramSimilarity = Math.max(0, 1 - chiSquared / 2)

  // Hash similarity (Hamming distance)
  let hammingDistance = 0
  for (let i = 0; i < features1.hash.length; i++) {
    if (features1.hash[i] !== features2.hash[i]) {
      hammingDistance++
    }
  }
  const hashSimilarity = Math.max(0, 1 - hammingDistance / features1.hash.length)

  // Combined similarity
  return (colorSimilarity * 0.3 + histogramSimilarity * 0.4 + hashSimilarity * 0.3) * 100
}

export default function VisualProductMatcher() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [imageUrl, setImageUrl] = useState("")
  const [matches, setMatches] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [threshold, setThreshold] = useState([30])
  const [sortBy, setSortBy] = useState("similarity")
  const [showAllProducts, setShowAllProducts] = useState(true)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setMatches(products.map((product) => ({ ...product, similarity: 0 })))
  }, [])

  const processImage = useCallback(
    async (imageSrc: string) => {
      setLoading(true)
      setShowAllProducts(false)
      console.log("[v0] Starting image processing for:", imageSrc)

      try {
        const img = new Image()
        img.crossOrigin = "anonymous"

        await new Promise((resolve, reject) => {
          img.onload = () => {
            console.log("[v0] Uploaded image loaded successfully")
            resolve(null)
          }
          img.onerror = (error) => {
            console.log("[v0] Error loading uploaded image:", error)
            reject(error)
          }
          img.src = imageSrc
        })

        const uploadedFeatures = await extractImageFeatures(img)
        console.log("[v0] Extracted features from uploaded image:", uploadedFeatures)

        const productMatches = []

        for (const product of products) {
          console.log("[v0] Processing product:", product.name, product.image)
          const productImg = new Image()
          productImg.crossOrigin = "anonymous"

          try {
            await new Promise((resolve, reject) => {
              productImg.onload = () => {
                console.log("[v0] Product image loaded:", product.name)
                resolve(null)
              }
              productImg.onerror = (error) => {
                console.log("[v0] Error loading product image:", product.name, error)
                resolve(null) // Continue with other products even if one fails
              }
              productImg.src = product.image
            })

            const productFeatures = await extractImageFeatures(productImg)
            const similarity = calculateSimilarity(uploadedFeatures, productFeatures)
            console.log("[v0] Similarity for", product.name, ":", similarity)

            productMatches.push({
              ...product,
              similarity: Math.round(similarity * 100) / 100,
            })
          } catch (error) {
            console.log("[v0] Error processing product:", product.name, error)
          }
        }

        console.log("[v0] Total matches found:", productMatches.length)

        // Sort matches
        productMatches.sort((a, b) => {
          if (sortBy === "similarity") return b.similarity - a.similarity
          if (sortBy === "price-low") return a.price - b.price
          if (sortBy === "price-high") return b.price - a.price
          return a.name.localeCompare(b.name)
        })

        setMatches(productMatches)
      } catch (error) {
        console.error("[v0] Error processing image:", error)
      } finally {
        setLoading(false)
      }
    },
    [sortBy],
  )

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setUploadedImage(result)
        processImage(result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUrlSubmit = () => {
    if (imageUrl) {
      setUploadedImage(imageUrl)
      processImage(imageUrl)
    }
  }

  const handleThresholdChange = (value: number[]) => {
    setThreshold(value)
  }

  const handleSortChange = (value: string) => {
    setSortBy(value)
    if (matches.length > 0) {
      const sortedMatches = [...matches].sort((a, b) => {
        if (value === "similarity") return b.similarity - a.similarity
        if (value === "price-low") return a.price - b.price
        if (value === "price-high") return b.price - a.price
        return a.name.localeCompare(b.name)
      })
      setMatches(sortedMatches)
    }
  }

  const filteredMatches = matches.filter((match) => match.similarity >= threshold[0])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Visual Product Matcher</h1>
          <p className="text-lg text-gray-600">Find similar products using image recognition</p>
        </header>

        {/* Upload Section */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-semibold mb-4">Upload or Enter Image</h2>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button onClick={() => fileInputRef.current?.click()} className="flex-1">
                    Choose File
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <div className="flex flex-1 gap-2">
                    <Input
                      type="url"
                      placeholder="Or enter image URL"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={handleUrlSubmit}>Load</Button>
                  </div>
                </div>
              </div>

              {uploadedImage && (
                <div className="text-center">
                  <img
                    src={uploadedImage || "/placeholder.svg"}
                    alt="Uploaded"
                    className="max-w-xs mx-auto rounded-lg shadow-md"
                  />
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Controls */}
        {uploadedImage && (
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Similarity Threshold: {threshold[0]}%</label>
                  <Slider
                    value={threshold}
                    onValueChange={handleThresholdChange}
                    max={100}
                    min={0}
                    step={5}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => handleSortChange(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="similarity">Similarity</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Results */}
        {loading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="mt-2 text-gray-600">Processing image...</p>
          </div>
        )}

        {((filteredMatches.length > 0 && !loading) || showAllProducts) && (
          <div>
            <h2 className="text-2xl font-bold mb-4">
              {showAllProducts
                ? `Product Catalog (${products.length} products)`
                : `Found ${filteredMatches.length} similar product${filteredMatches.length !== 1 ? "s" : ""} (${matches.length} total matches, ${filteredMatches.length} above ${threshold[0]}% threshold)`}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {(showAllProducts ? products.map((p) => ({ ...p, similarity: 0 })) : filteredMatches).map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square relative">
                    <img
                      src={product.image || "/placeholder.svg?height=300&width=300&query=product"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        console.log("[v0] Image failed to load:", product.image)
                        e.currentTarget.src = "/diverse-products-still-life.png"
                      }}
                    />
                    {!showAllProducts && (
                      <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-sm font-medium">
                        {product.similarity}%
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-2 capitalize">{product.category}</p>
                    <p className="text-xl font-bold text-blue-600">₹{product.price}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {filteredMatches.length === 0 && uploadedImage && !loading && !showAllProducts && (
          <div className="text-center py-8">
            <p className="text-gray-600">
              {matches.length > 0
                ? `Found ${matches.length} matches, but none above ${threshold[0]}% similarity threshold. Try lowering the threshold.`
                : "No similar products found. Try a different image."}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
