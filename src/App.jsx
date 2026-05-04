import { useState, useEffect } from 'react';

const items = [
  {
    id: 1,
    name: 'Apple',
    category: 'Fruit',
    price: 0.5,
    image: '/images/apple.svg'
  },
  {
    id: 2,
    name: 'Banana',
    category: 'Fruit',
    price: 0.35,
    image: '/images/banana.svg'
  },
  {
    id: 3,
    name: 'Carrot',
    category: 'Vegetable',
    price: 0.4,
    image: '/images/carrot.svg'
  },
  {
    id: 4,
    name: 'Lettuce',
    category: 'Vegetable',
    price: 0.8,
    image: '/images/lettuce.svg'
  },
  {
    id: 5,
    name: 'Milk',
    category: 'Dairy',
    price: 1.2,
    image: '/images/milk.svg'
  },
  {
    id: 6,
    name: 'Cheese',
    category: 'Dairy',
    price: 2.5,
    image: '/images/cheese.svg'
  }
];

const categories = ['All', 'Fruit', 'Vegetable', 'Dairy'];

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState('All');
  const [itemData, setItemData] = useState(items);

  useEffect(() => {
    const fetchImages = async () => {
      const loaded = await Promise.all(
        items.map(async (item) => {
          try {
            const response = await fetch(
              `https://source.unsplash.com/120x100/?${encodeURIComponent(item.name)}`,
              { redirect: 'follow' }
            );
            return { ...item, image: response.url };
          } catch (error) {
            return item;
          }
        })
      );
      setItemData(loaded);
    };

    fetchImages();
  }, []);

  const filteredItems =
    filter === 'All'
      ? itemData
      : itemData.filter((item) => item.category === filter);

  const addToCart = (item) => {
    if (!cart.find((cartItem) => cartItem.id === item.id)) {
      setCart([...cart, item]);
    }
  };

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <header className="top-bar">
        <h1>Grocery Shop</h1>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>

      <section className="controls">
        <div>
          <span>Filter by category:</span>
          <div className="filter-buttons">
            {categories.map((category) => (
              <button
                key={category}
                className={filter === category ? 'active' : ''}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="cart-summary">
          <h2>Cart</h2>
          <p>{cart.length} item(s)</p>
          {cart.length > 0 && (
            <ul>
              {cart.map((item) => (
                <li key={item.id}>
                  {item.name} - ${item.price.toFixed(2)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <main>
        <h2>Shopping List</h2>
        <div className="item-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="item-card">
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>{item.category}</p>
              </div>
              <div className="item-footer">
                <span>${item.price.toFixed(2)}</span>
                <button onClick={() => addToCart(item)}>
                  {cart.find((cartItem) => cartItem.id === item.id)
                    ? 'Added'
                    : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
