import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

const MOCK_PLANTS = [
  {
    id: 1,
    title: "Rose Plant",
    price: 25,
    images: ["https://images.pexels.com/photos/736230/pexels-photo-736230.jpeg?auto=compress&cs=tinysrgb&w=600"],
    description: "Beautiful rose plant with stunning blooms. Requires moderate watering and full sunlight.",
    watering: "Moderate",
    sunlight: ["Full Sun"]
  },
  {
    id: 2,
    title: "Jasmine Plant",
    price: 30,
    images: ["https://celebratednest.com/wp-content/uploads/2023/04/flowering-jasmine-plant-1.jpg"],
    description: "Fragrant jasmine plant perfect for gardens. Needs regular watering and partial sun.",
    watering: "Regular",
    sunlight: ["Partial Sun"]
  },
  {
    id: 3,
    title: "Lavender",
    price: 20,
    images: ["https://images.pexels.com/photos/207518/pexels-photo-207518.jpeg?auto=compress&cs=tinysrgb&w=600"],
    description: "Aromatic lavender plant with purple flowers. Low watering needs and loves full sun.",
    watering: "Low",
    sunlight: ["Full Sun"]
  },
  {
    id: 4,
    title: "Tulsi (Holy Basil)",
    price: 15,
    images: ["https://res.cloudinary.com/jerrick/image/upload/d_642250b563292b35f27461a7.png,f_jpg,fl_progressive,q_auto,w_1024/67d9531d13d3c4001db73efc.jpg"],
    description: "Sacred tulsi plant with medicinal properties. Moderate watering and full sun required.",
    watering: "Moderate",
    sunlight: ["Full Sun"]
  },
  {
    id: 5,
    title: "Money Plant",
    price: 18,
    images: ["https://naturetouch.co.in/wp-content/uploads/2021/10/DSC_0480-scaled.jpg"],
    description: "Easy to grow money plant, perfect for indoors. Low maintenance and partial shade.",
    watering: "Low",
    sunlight: ["Partial Shade"]
  },
  {
    id: 6,
    title: "Aloe Vera",
    price: 22,
    images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVo6rhRaF-a9LbnJufDZfhzIFpkHavkTExKQ&s"],
    description: "Medicinal aloe vera plant. Very low watering needs and loves bright light.",
    watering: "Very Low",
    sunlight: ["Bright Light"]
  },
  {
    id: 7,
    title: "Marigold",
    price: 12,
    images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPv7AyOS-I4egs9JabHnO8Gzuadt6CKn5RnA&s"],
    description: "Vibrant marigold flowers. Regular watering and full sun exposure needed.",
    watering: "Regular",
    sunlight: ["Full Sun"]
  },
  {
    id: 8,
    title: "Snake Plant",
    price: 28,
    images: ["https://images.pexels.com/photos/2123482/pexels-photo-2123482.jpeg?auto=compress&cs=tinysrgb&w=600"],
    description: "Hardy snake plant, perfect air purifier. Minimal watering and low light tolerant.",
    watering: "Minimal",
    sunlight: ["Low to Bright Light"]
  },
  {
    id: 9,
    title: "Peace Lily",
    price: 35,
    images: ["https://images.pexels.com/photos/3076899/pexels-photo-3076899.jpeg?auto=compress&cs=tinysrgb&w=600"],
    description: "Elegant peace lily with white flowers. Moderate watering and indirect light.",
    watering: "Moderate",
    sunlight: ["Indirect Light"]
  },
  {
    id: 10,
    title: "Hibiscus",
    price: 32,
    images: ["https://nurserylive.com/cdn/shop/products/nurserylive-g-hibiscus-gudhal-flower-red-plant-213118_600x600.jpg?v=1751707084"],
    description: "Tropical hibiscus with colorful flowers. Regular watering and full sun needed.",
    watering: "Regular",
    sunlight: ["Full Sun"]
  },
  {
    id: 11,
    title: "Spider Plant",
    price: 16,
    images: ["https://images.pexels.com/photos/7084309/pexels-photo-7084309.jpeg?auto=compress&cs=tinysrgb&w=600"],
    description: "Easy care spider plant with cascading leaves. Moderate watering and indirect light.",
    watering: "Moderate",
    sunlight: ["Indirect Light"]
  },
  {
    id: 12,
    title: "Cactus",
    price: 14,
    images: ["https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?auto=compress&cs=tinysrgb&w=600"],
    description: "Desert cactus plant. Very low watering needs and loves direct sunlight.",
    watering: "Very Low",
    sunlight: ["Direct Sunlight"]
  },
  {
    id: 13,
    title: "Bougainvillea",
    price: 38,
    images: ["https://images.pexels.com/photos/4505168/pexels-photo-4505168.jpeg?auto=compress&cs=tinysrgb&w=600"],
    description: "Stunning bougainvillea with colorful bracts. Moderate watering and full sun.",
    watering: "Moderate",
    sunlight: ["Full Sun"]
  },
  {
    id: 14,
    title: "Mint Plant",
    price: 10,
    images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4yChNFTWBe-tRf8GNx8qQdg_judKX2Tq7jw&s"],
    description: "Fresh mint plant for kitchen garden. Regular watering and partial sun.",
    watering: "Regular",
    sunlight: ["Partial Sun"]
  },
  {
    id: 15,
    title: "Bamboo Palm",
    price: 45,
    images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXxqIzZZ0Q4hAM1GlGoJx7lBWfF5NVm0st0w&s"],
    description: "Tropical bamboo palm for indoor decoration. Moderate watering and bright indirect light.",
    watering: "Moderate",
    sunlight: ["Bright Indirect Light"]
  },
  {
    id: 16,
    title: "Fern",
    price: 24,
    images: ["https://images.pexels.com/photos/1407305/pexels-photo-1407305.jpeg?auto=compress&cs=tinysrgb&w=600"],
    description: "Lush green fern plant. High humidity and regular watering needed.",
    watering: "Regular",
    sunlight: ["Shade to Partial Shade"]
  },
  {
  "id": 18,
  "title": "Basil",
  "price": 15,
  "images": [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS57gpArLl_40G06Cwp7PID1Zw2WLgsL0C6J5VJ-iM65Und6u2HJJux6CKG0QB8Ei5UNsLT4GIm7_oz2CMRQXIVeaQdzJrrtBTkvLvQe5c&s=10"  ],
  "description": "Aromatic basil herb, perfect for cooking. Needs regular watering and plenty of sunlight.",
  "watering": "Regular",
  "sunlight": ["Full Sun", "Partial Shade"]
},
{
  "id": 19,
  "title": "Lettuce",
  "price": 18,
  "images": [
    "https://images.pexels.com/photos/7542903/pexels-photo-7542903.jpeg?auto=compress&cs=tinysrgb&w=600"
  ],
  "description": "Fresh lettuce plant, perfect for salads and sandwiches. Thrives in cool weather with regular watering.",
  "watering": "Regular",
  "sunlight": ["Full Sun to Partial Shade"]
},
{
  "id": 20,
  "title": "Tomato",
  "price": 35,
  "images": [
    "https://images.pexels.com/photos/32335233/pexels-photo-32335233.jpeg?auto=compress&cs=tinysrgb&w=600"
  ],
  "description": "Healthy tomato plant with ripe tomatoes — great for home gardens and fresh cooking.",
  "watering": "Moderate",
  "sunlight": ["Full Sun"]
},
{
  "id": 21,
  "title": "Spinach",
  "price": 22,
  "images": [
    "https://images.pexels.com/photos/35252799/pexels-photo-35252799.jpeg?auto=compress&cs=tinysrgb&w=600"
  ],
  "description": "Nutritious spinach plant with vibrant green leaves, perfect for salads and cooking.",
  "watering": "Moderate",
  "sunlight": ["Full Sun to Partial Shade"]
}

,
{
  "id": 22,
  "title": "Red Chili Pepper",
  "price": 28,
  "images": [
    "https://images.pexels.com/photos/35531529/pexels-photo-35531529.jpeg?auto=compress&cs=tinysrgb&w=600"
  ],
  "description": "Vibrant chili pepper plant with ripe red chilies — perfect for adding spice and flavor to your dishes.",
  "watering": "Moderate",
  "sunlight": ["Full Sun"]
},
{
  "id": 23,
  "title": "Cucumber",
  "price": 26,
  "images": [
    "https://www.buynfarm.in/wp-content/uploads/2024/03/Salad-Cucumber.jpg"
  ],
  "description": "Fresh cucumber plant with fruit and flowers — great for home gardens and salads.",
  "watering": "Moderate",
  "sunlight": ["Full Sun"]
},
{
  "id": 24,
  "title": "Parsley",
  "price": 20,
  "images": [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Petroselinum.jpg/250px-Petroselinum.jpg"
  ],
  "description": "Fresh green parsley leaves — great for garnishing dishes and adding flavor to a variety of recipes.",
  "watering": "Moderate",
  "sunlight": ["Full Sun to Partial Shade"]
},
{
  "id": 25,
  "title": "Kale",
  "price": 28,
  "images": [
    "https://gardeningsg.nparks.gov.sg/images/Plants/Kale_JacChua%20(1).jpg"
  ],
  "description": "Nutritious kale plant with dark green curly leaves — perfect for salads, smoothies, and cooking.",
  "watering": "Moderate",
  "sunlight": ["Full Sun to Partial Shade"]
},
{
  "id": 26,
  "title": "Mint",
  "price": 18,
  "images": [
    "https://royalsplant.com/wp-content/uploads/2023/12/mint-basket_full_width.jpg"
  ],
  "description": "Refreshing mint plant with fragrant leaves — perfect for teas, garnishes, and cooking.",
  "watering": "Moderate",
  "sunlight": ["Full Sun to Partial Shade"]
},
{
  "id": 27,
  "title": "Tulip",
  "price": 25,
  "images": [
    "https://radhakrishnaagriculture.in/cdn/shop/files/tulippink.jpg?v=1709535397&width=533"
  ],
  "description": "Beautiful tulip flower, perfect for gardens and bouquets. Needs regular watering and plenty of sunlight.",
  "watering": "Regular",
  "sunlight": ["Full Sun"]
},
{
  "id": 28,
  "title": "Daffodil",
  "price": 22,
  "images": [
    "https://m.media-amazon.com/images/I/51teIryFtyL._AC_UF1000,1000_QL80_.jpg"
  ],
  "description": "Bright yellow daffodil flowers, perfect for spring gardens. Requires regular watering and full sunlight.",
  "watering": "Regular",
  "sunlight": ["Full Sun"]
},
{
  "id": 30,
  "title": "Lily",
  "price": 27,
  "images": [
    
    "https://images.jdmagicbox.com/quickquotes/images_main/lilly-flower-plant-2213598904-grxg0tyg.jpg"
  ],
  "description": "Beautiful white lily flowers, perfect for gardens and bouquets. Needs regular watering and full sunlight.",
  "watering": "Regular",
  "sunlight": ["Full Sun"]
}









]

const Home = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('search')

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      
      if (searchQuery && searchQuery.trim() !== '') {
        const filtered = MOCK_PLANTS.filter(plant => 
          plant.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          plant.description.toLowerCase().includes(searchQuery.toLowerCase())
        )
        setProducts(filtered.length > 0 ? filtered : MOCK_PLANTS)
      } else {
        setProducts(MOCK_PLANTS)
      }
      
      setLoading(false)
    }

    fetchProducts()
  }, [searchQuery])

  if (loading) {
    return <div className="loading">Loading amazing plants...</div>
  }

  if (products.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-icon">🌿</div>
        <div className="empty-cart-text">No plants found. Try searching for something else!</div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="page-title">
        {searchQuery ? `Search Results for "${searchQuery}"` : 'Discover Beautiful Plants'}
      </h1>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default Home