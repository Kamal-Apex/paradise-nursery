import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";

const plantsData = [
  {
    category: "Air Purifying Plants",
    plants: [
      {
        name: "Snake Plant",
        image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=300&q=80",
        cost: 15,
      },
      {
        name: "Spider Plant",
        image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=300&q=80",
        cost: 12,
      },
      {
        name: "Peace Lily",
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=300&q=80",
        cost: 18,
      },
      {
        name: "Boston Fern",
        image: "https://images.unsplash.com/photo-1587049352847-4a222e784d38?auto=format&fit=crop&w=300&q=80",
        cost: 14,
      },
      {
        name: "Aloe Vera",
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=300&q=80",
        cost: 10,
      },
      {
        name: "Rubber Plant",
        image: "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?auto=format&fit=crop&w=300&q=80",
        cost: 20,
      },
    ],
  },
  {
    category: "Aromatic Fragrant Plants",
    plants: [
      {
        name: "Lavender",
        image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=300&q=80",
        cost: 16,
      },
      {
        name: "Jasmine",
        image: "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?auto=format&fit=crop&w=300&q=80",
        cost: 19,
      },
      {
        name: "Rosemary",
        image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=300&q=80",
        cost: 13,
      },
      {
        name: "Mint",
        image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=300&q=80",
        cost: 9,
      },
      {
        name: "Gardenia",
        image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=300&q=80",
        cost: 22,
      },
      {
        name: "Lemon Balm",
        image: "https://images.unsplash.com/photo-1594313362642-74d8e2b7b5d1?auto=format&fit=crop&w=300&q=80",
        cost: 11,
      },
    ],
  },
  {
    category: "Insect Repellent Plants",
    plants: [
      {
        name: "Marigold",
        image: "https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=300&q=80",
        cost: 8,
      },
      {
        name: "Citronella Grass",
        image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=300&q=80",
        cost: 15,
      },
      {
        name: "Catnip",
        image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=300&q=80",
        cost: 12,
      },
      {
        name: "Basil",
        image: "https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=300&q=80",
        cost: 10,
      },
      {
        name: "Geranium",
        image: "https://images.unsplash.com/photo-1560717845-968823efbee1?auto=format&fit=crop&w=300&q=80",
        cost: 17,
      },
      {
        name: "Chrysanthemum",
        image: "https://images.unsplash.com/photo-1502977249166-824b3a8a4d6d?auto=format&fit=crop&w=300&q=80",
        cost: 14,
      },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const isInCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  return (
    <div className="product-list-container">
      <nav className="navbar">
        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/plants">Plants</Link>
          <Link to="/cart">Cart</Link>
        </div>
        <div className="cart-icon">🛒 Cart ({totalCartCount})</div>
      </nav>

      <h1 style={{ margin: "20px 0", color: "#1b5e20" }}>
        Paradise Nursery - Plants
      </h1>

      {plantsData.map((group) => (
        <div className="category-section" key={group.category}>
          <h2>{group.category}</h2>
          <div className="plants-grid">
            {group.plants.map((plant) => {
              const added = isInCart(plant.name);
              return (
                <div className="plant-card" key={plant.name}>
                  <img src={plant.image} alt={plant.name} />
                  <h3>{plant.name}</h3>
                  <p>${plant.cost}</p>
                  <button
                    className="add-btn"
                    disabled={added}
                    onClick={() =>
                      dispatch(
                        addItem({
                          name: plant.name,
                          image: plant.image,
                          cost: plant.cost,
                        })
                      )
                    }
                  >
                    {added ? "Added" : "Add to Cart"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
