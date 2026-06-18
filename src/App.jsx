import "./App.css";

const CATEGORY_CARDS = [
  {
    id: 1,
    title: "Revamp your home in style",
    type: "multi",
    linkText: "Explore more",
    items: [
      {
        name: "Cushion covers",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500"
      },
      {
        name: "Figurines",
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500"
      },
      {
        name: "Storage",
        image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=500"
      },
      {
        name: "Lighting",
        image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=500"
      }
    ]
  },
  {
    id: 2,
    title: "Appliances for your home",
    type: "multi",
    linkText: "See more",
    items: [
      {
        name: "AC",
        image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=500"
      },
      {
        name: "Refrigerator",
        image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=500"
      },
      {
        name: "Microwave",
        image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=500"
      },
      {
        name: "Washing Machine",
        image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500"
      }
    ]
  },
  {
    id: 3,
    title: "Starting ₹199 | Fashion",
    type: "single",
    linkText: "Shop now",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=900"
  },
  {
    id: 4,
    title: "Latest Smartphones",
    type: "single",
    linkText: "View all offers",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900"
  },
  {
    id: 5,
    title: "Gaming accessories",
    type: "multi",
    linkText: "Discover more",
    items: [
      {
        name: "Headsets",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
      },
      {
        name: "Keyboard",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500"
      },
      {
        name: "Mouse",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500"
      },
      {
        name: "Chair",
        image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500"
      }
    ]
  },
  {
    id: 6,
    title: "Laptops & Accessories",
    type: "single",
    linkText: "See details",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900"
  },
  {
    id: 7,
    title: "Beauty picks",
    type: "multi",
    linkText: "Shop now",
    items: [
      {
        name: "Makeup",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500"
      },
      {
        name: "Skincare",
        image: "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=500"
      },
      {
        name: "Haircare",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500"
      },
      {
        name: "Fragrance",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500"
      }
    ]
  },
  {
    id: 8,
    title: "Top deals on electronics",
    type: "single",
    linkText: "Explore",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900"
  }
];

function App() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="app">
      <header>
        <div className="nav-belt">
          <div className="logo-section">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
              alt="Amazon"
              className="logo"
            />
            <span className="in-badge">.in</span>
          </div>

          <div className="location">
            <span>Delivering to Mumbai 400001</span>
            <strong>Update location</strong>
          </div>

          <div className="search-bar">
            <select>
              <option>All</option>
            </select>
            <input placeholder="Search Amazon.in" />
            <button>🔍</button>
          </div>

          <div className="nav-item">
            <span>Hello, Sign in</span>
            <strong>Account & Lists</strong>
          </div>

          <div className="nav-item">
            <span>Returns</span>
            <strong>& Orders</strong>
          </div>

          <div className="cart">
            🛒 Cart
          </div>
        </div>

        <div className="nav-main">
          <span>☰ All</span>
          <span>Fresh</span>
          <span>Amazon miniTV</span>
          <span>Sell</span>
          <span>Best Sellers</span>
          <span>Mobiles</span>
          <span>Today's Deals</span>
          <span>Electronics</span>
          <span>Prime</span>
          <span>Customer Service</span>
          <span>Fashion</span>
          <span>Home & Kitchen</span>
        </div>
      </header>

      <main>
        <div className="hero-banner">
          <div className="hero-content">
            <h1>Great Indian Shopping Festival</h1>
            <p>Deals on phones, laptops, fashion and more</p>
          </div>
        </div>

        <div className="grid-container">
          {CATEGORY_CARDS.map((card) => (
            <div className="card" key={card.id}>
              <h2>{card.title}</h2>

              {card.type === "multi" ? (
                <div className="multi-grid">
                  {card.items.map((item, index) => (
                    <div key={index} className="grid-item">
                      <img src={item.image} alt={item.name} />
                      <p>{item.name}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="single-image">
                  <img src={card.image} alt={card.title} />
                </div>
              )}

              <a href="/">{card.linkText}</a>
            </div>
          ))}
        </div>
      </main>

      <footer>
        <button className="back-top" onClick={scrollTop}>
          Back to top
        </button>

        <div className="footer-links">
          <div>
            <h4>Get to Know Us</h4>
            <p>About Us</p>
            <p>Careers</p>
            <p>Press Releases</p>
          </div>

          <div>
            <h4>Connect with Us</h4>
            <p>Facebook</p>
            <p>Instagram</p>
            <p>Twitter</p>
          </div>

          <div>
            <h4>Make Money with Us</h4>
            <p>Sell on Amazon</p>
            <p>Affiliate Program</p>
            <p>Advertise Products</p>
          </div>

          <div>
            <h4>Let Us Help You</h4>
            <p>Your Account</p>
            <p>Returns Centre</p>
            <p>Help</p>
          </div>
        </div>

        <div className="footer-bottom">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
            alt="Amazon"
            className="logo"
          />
          <span>English</span>
          <span>© 2026 Amazon Clone Project</span>
        </div>
      </footer>
    </div>
  );
}

export default App;