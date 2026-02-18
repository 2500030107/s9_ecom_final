import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Food = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const response = await fetch(
          "https://www.themealdb.com/api/json/v1/1/search.php?s="
        );
        const data = await response.json();
        setFoods(data.meals || []);
      } catch {
        setError("Something went wrong while fetching food.");
      } finally {
        setLoading(false);
      }
    };

    fetchFood();
  }, []);

  const handleAddToCart = (food) => {
    addToCart({
      id: food.idMeal,
      title: food.strMeal,
      price: 299,
      image: food.strMealThumb,
      quantity: 1,
    });
  };

  const handleBuyNow = (food) => {
    addToCart({
      id: food.idMeal,
      title: food.strMeal,
      price: 299,
      image: food.strMealThumb,
      quantity: 1,
    });
    navigate("/cart");
  };

  if (loading)
    return (
      <h2
        style={{
          textAlign: "center",
          marginTop: "50px",
          fontSize: "1.5rem",
          color: "#555",
        }}
      >
        Loading...
      </h2>
    );
  if (error)
    return (
      <h2
        style={{
          textAlign: "center",
          marginTop: "50px",
          fontSize: "1.5rem",
          color: "#555",
        }}
      >
        {error}
      </h2>
    );

  return (
    <div
      style={{
        padding: "40px 20px",
        backgroundColor: "#7cb34233", // light green background
        minHeight: "100vh",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "2.5rem",
          color: "#fff",
          marginBottom: "30px",
        }}
      >
        Discover Delicious Foods
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {foods.map((food) => (
          <div
            key={food.idMeal}
            style={{
              backgroundColor: "#fff",
              borderRadius: "12px",
              overflow: "hidden",
              position: "relative",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Heart Icon */}
            <div
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                backgroundColor: "rgba(255,255,255,0.8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                fontSize: "18px",
              }}
              onClick={() => alert("Wishlist toggle!")}
            >
              🤍
            </div>

            <img
              src={food.strMealThumb}
              alt={food.strMeal}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "15px", flexGrow: 1 }}>
              <h3
                style={{
                  fontSize: "1.1rem",
                  color: "#333",
                  marginBottom: "10px",
                }}
              >
                {food.strMeal}
              </h3>
              <p
                style={{
                  fontWeight: "bold",
                  color: "#7cb342",
                  marginBottom: "15px",
                }}
              >
                ₹299
              </p>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => handleAddToCart(food)}
                  style={{
                    flex: 1,
                    padding: "10px 0",
                    border: "1px solid #7cb342",
                    borderRadius: "25px",
                    backgroundColor: "transparent",
                    color: "#7cb342",
                    fontWeight: "bold",
                    cursor: "pointer",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#eaf6e0")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "transparent")
                  }
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => handleBuyNow(food)}
                  style={{
                    flex: 1,
                    padding: "10px 0",
                    border: "none",
                    borderRadius: "25px",
                    backgroundColor: "#7cb342",
                    color: "#fff",
                    fontWeight: "bold",
                    cursor: "pointer",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#669b27")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#7cb342")
                  }
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Food;
