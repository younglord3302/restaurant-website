const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
const mockData = {
  menu: [
    // Appetizers
    {
      id: 1,
      name: "Bruschetta",
      category: "appetizers",
      price: 12.99,
      description: "Toasted bread topped with tomatoes, garlic, basil, and olive oil",
      image: "/images/bruschetta.svg",
      ingredients: ["Bread", "Tomatoes", "Garlic", "Basil", "Olive Oil"],
      isVegetarian: true,
      isVegan: true,
      spicy: false
    },
    {
      id: 13,
      name: "Antipasto Platter",
      category: "appetizers",
      price: 16.99,
      description: "Selection of cured meats, cheeses, olives, and roasted vegetables",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
      ingredients: ["Prosciutto", "Salami", "Mozzarella", "Olives", "Roasted Vegetables"],
      isVegetarian: false,
      isVegan: false,
      spicy: false
    },
    {
      id: 14,
      name: "Mozzarella Sticks",
      category: "appetizers",
      price: 11.99,
      description: "Golden fried mozzarella cheese sticks with marinara dipping sauce",
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
      ingredients: ["Mozzarella", "Breading", "Marinara Sauce"],
      isVegetarian: true,
      isVegan: false,
      spicy: false
    },
    {
      id: 15,
      name: "Spinach Artichoke Dip",
      category: "appetizers",
      price: 13.99,
      description: "Creamy spinach and artichoke dip served with tortilla chips",
      image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop",
      ingredients: ["Spinach", "Artichokes", "Cream Cheese", "Tortilla Chips"],
      isVegetarian: true,
      isVegan: false,
      spicy: false
    },

    // Mains
    {
      id: 4,
      name: "Grilled Salmon",
      category: "mains",
      price: 24.99,
      description: "Fresh Atlantic salmon grilled to perfection with lemon herb butter",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
      ingredients: ["Salmon", "Lemon", "Herbs", "Butter"],
      isVegetarian: false,
      isVegan: false,
      spicy: false
    },
    {
      id: 5,
      name: "Ribeye Steak",
      category: "mains",
      price: 32.99,
      description: "12oz prime ribeye steak cooked to your liking",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
      ingredients: ["Ribeye Steak", "Seasonings"],
      isVegetarian: false,
      isVegan: false,
      spicy: false
    },
    {
      id: 6,
      name: "Margherita Pizza",
      category: "mains",
      price: 18.99,
      description: "Classic pizza with tomato sauce, fresh mozzarella, and basil",
      image: "/images/margherita-pizza.svg",
      ingredients: ["Pizza Dough", "Tomato Sauce", "Mozzarella", "Basil"],
      isVegetarian: true,
      isVegan: false,
      spicy: false
    },
    {
      id: 7,
      name: "Vegetable Stir Fry",
      category: "mains",
      price: 16.99,
      description: "Mixed vegetables stir-fried with tofu in ginger soy sauce",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
      ingredients: ["Mixed Vegetables", "Tofu", "Ginger", "Soy Sauce"],
      isVegetarian: true,
      isVegan: true,
      spicy: false
    },
    {
      id: 16,
      name: "Chicken Parmesan",
      category: "mains",
      price: 22.99,
      description: "Breaded chicken breast topped with marinara sauce and melted mozzarella",
      image: "https://images.unsplash.com/photo-1632778149955-e80a8d0db846?w=400&h=300&fit=crop",
      ingredients: ["Chicken Breast", "Breading", "Marinara Sauce", "Mozzarella"],
      isVegetarian: false,
      isVegan: false,
      spicy: false
    },
    {
      id: 17,
      name: "Penne Pasta Alfredo",
      category: "mains",
      price: 19.99,
      description: "Creamy fettuccine Alfredo with parmesan cheese and herbs",
      image: "https://images.unsplash.com/photo-1551892376-c73baef88c36?w=400&h=300&fit=crop",
      ingredients: ["Penne Pasta", "Cream", "Parmesan", "Butter", "Herbs"],
      isVegetarian: true,
      isVegan: false,
      spicy: false
    },
    {
      id: 18,
      name: "Lamb Rack",
      category: "mains",
      price: 28.99,
      description: "Herb-crusted rack of lamb with rosemary jus",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
      ingredients: ["Lamb Rack", "Herbs", "Rosemary", "Red Wine"],
      isVegetarian: false,
      isVegan: false,
      spicy: false
    },
    {
      id: 19,
      name: "Eggplant Parmesan",
      category: "mains",
      price: 17.99,
      description: "Breaded eggplant slices layered with marinara and mozzarella",
      image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
      ingredients: ["Eggplant", "Breading", "Marinara Sauce", "Mozzarella"],
      isVegetarian: true,
      isVegan: false,
      spicy: false
    },
    {
      id: 20,
      name: "Seafood Risotto",
      category: "mains",
      price: 26.99,
      description: "Creamy Arborio rice with mixed seafood and saffron",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
      ingredients: ["Arborio Rice", "Mixed Seafood", "Saffron", "White Wine"],
      isVegetarian: false,
      isVegan: false,
      spicy: false
    },

    // Desserts
    {
      id: 8,
      name: "Tiramisu",
      category: "desserts",
      price: 8.99,
      description: "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone",
      image: "/images/tiramisu.svg",
      ingredients: ["Ladyfingers", "Coffee", "Mascarpone", "Cocoa"],
      isVegetarian: true,
      isVegan: false,
      spicy: false
    },
    {
      id: 9,
      name: "Chocolate Lava Cake",
      category: "desserts",
      price: 9.99,
      description: "Warm chocolate cake with molten center, served with vanilla ice cream",
      image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=300&fit=crop",
      ingredients: ["Chocolate", "Flour", "Eggs", "Vanilla Ice Cream"],
      isVegetarian: true,
      isVegan: false,
      spicy: false
    },
    {
      id: 21,
      name: "Cannoli",
      category: "desserts",
      price: 7.99,
      description: "Crispy pastry shells filled with sweet ricotta cream",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
      ingredients: ["Pastry Shell", "Ricotta", "Sugar", "Chocolate Chips"],
      isVegetarian: true,
      isVegan: false,
      spicy: false
    },
    {
      id: 22,
      name: "Panna Cotta",
      category: "desserts",
      price: 8.99,
      description: "Silky vanilla custard topped with berry compote",
      image: "https://images.unsplash.com/photo-1488477304112-4944851de03d?w=400&h=300&fit=crop",
      ingredients: ["Cream", "Sugar", "Vanilla", "Gelatin", "Berry Compote"],
      isVegetarian: true,
      isVegan: false,
      spicy: false
    },
    {
      id: 23,
      name: "Gelato Selection",
      category: "desserts",
      price: 6.99,
      description: "Three scoops of authentic Italian gelato in various flavors",
      image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400&h=300&fit=crop",
      ingredients: ["Milk", "Sugar", "Flavorings"],
      isVegetarian: true,
      isVegan: false,
      spicy: false
    },

    // Drinks
    {
      id: 10,
      name: "Craft Beer",
      category: "drinks",
      price: 6.99,
      description: "Local craft beer selection",
      image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&h=300&fit=crop",
      ingredients: ["Beer"],
      isVegetarian: true,
      isVegan: true,
      spicy: false
    },
    {
      id: 11,
      name: "House Wine",
      category: "drinks",
      price: 8.99,
      description: "Red or white house wine",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop",
      ingredients: ["Wine"],
      isVegetarian: true,
      isVegan: true,
      spicy: false
    },
    {
      id: 12,
      name: "Fresh Juice",
      category: "drinks",
      price: 4.99,
      description: "Orange, apple, or cranberry juice",
      image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&h=300&fit=crop",
      ingredients: ["Fresh Fruit Juice"],
      isVegetarian: true,
      isVegan: true,
      spicy: false
    },
    {
      id: 24,
      name: "Italian Soda",
      category: "drinks",
      price: 3.99,
      description: "Sparkling water with Italian syrup flavors",
      image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400&h=300&fit=crop",
      ingredients: ["Sparkling Water", "Italian Syrup"],
      isVegetarian: true,
      isVegan: true,
      spicy: false
    },
    {
      id: 25,
      name: "Espresso",
      category: "drinks",
      price: 4.99,
      description: "Authentic Italian espresso made from premium beans",
      image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=300&fit=crop",
      ingredients: ["Espresso Beans", "Water"],
      isVegetarian: true,
      isVegan: true,
      spicy: false
    },
    {
      id: 26,
      name: "Limoncello",
      category: "drinks",
      price: 9.99,
      description: "Traditional Italian lemon liqueur, served chilled",
      image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop",
      ingredients: ["Lemon", "Alcohol", "Sugar"],
      isVegetarian: true,
      isVegan: true,
      spicy: false
    }
  ],

  restaurant: {
    name: "Bella Vista Restaurant",
    description: "A fine dining experience with authentic Italian cuisine and modern American twists. Our chefs use only the freshest ingredients to create memorable dining experiences.",
    address: "123 Main Street, Downtown, City 12345",
    phone: "(555) 123-4567",
    email: "info@bellavista.com",
    hours: {
      monday: "5:00 PM - 10:00 PM",
      tuesday: "5:00 PM - 10:00 PM",
      wednesday: "5:00 PM - 10:00 PM",
      thursday: "5:00 PM - 10:00 PM",
      friday: "5:00 PM - 11:00 PM",
      saturday: "4:00 PM - 11:00 PM",
      sunday: "4:00 PM - 9:00 PM"
    },
    social: {
      facebook: "https://facebook.com/bellavista",
      instagram: "https://instagram.com/bellavista",
      twitter: "https://twitter.com/bellavista"
    }
  },

  reviews: [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      comment: "Amazing food and service! The bruschetta was incredible and the salmon was cooked perfectly. The tiramisu was the perfect ending to our meal.",
      date: "2024-01-15",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Mike Chen",
      rating: 5,
      comment: "Best Italian restaurant in town. The atmosphere is perfect for special occasions. Our anniversary dinner was unforgettable!",
      date: "2024-01-12",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Emily Davis",
      rating: 4,
      comment: "Great menu selection and the staff was very attentive. Will definitely return! The eggplant parmesan was exceptional.",
      date: "2024-01-10",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "David Rodriguez",
      rating: 5,
      comment: "The seafood risotto was absolutely divine! Fresh ingredients and perfect cooking. Highly recommend for seafood lovers.",
      date: "2024-01-08",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 5,
      name: "Lisa Thompson",
      rating: 5,
      comment: "Romantic atmosphere and exceptional service. The lamb rack was cooked to perfection. A true culinary experience!",
      date: "2024-01-05",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 6,
      name: "James Wilson",
      rating: 4,
      comment: "Great wine selection to accompany the meals. The chicken parmesan reminded me of my grandmother's cooking. Cozy and welcoming.",
      date: "2024-01-03",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 7,
      name: "Maria Garcia",
      rating: 5,
      comment: "Authentic Italian flavors that transported me back to Rome. The cannoli were heavenly! Best dessert I've had in years.",
      date: "2024-01-01",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 8,
      name: "Robert Kim",
      rating: 5,
      comment: "Outstanding service from start to finish. The gelato selection was amazing - tried three different flavors and loved them all!",
      date: "2023-12-28",
      avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop&crop=face"
    }
  ],

  reservations: []
};

// Routes
app.get('/api/menu', (req, res) => {
  const { category, search } = req.query;
  let filteredMenu = mockData.menu;

  if (category && category !== 'all') {
    filteredMenu = filteredMenu.filter(item => item.category === category);
  }

  if (search) {
    filteredMenu = filteredMenu.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(filteredMenu);
});

app.get('/api/menu/:id', (req, res) => {
  const item = mockData.menu.find(item => item.id === parseInt(req.params.id));
  if (item) {
    res.json(item);
  } else {
    res.status(404).json({ message: 'Menu item not found' });
  }
});

app.get('/api/restaurant', (req, res) => {
  res.json(mockData.restaurant);
});

app.get('/api/reviews', (req, res) => {
  res.json(mockData.reviews);
});

app.post('/api/reservations', (req, res) => {
  const { name, email, phone, date, time, guests, specialRequests } = req.body;

  const newReservation = {
    id: mockData.reservations.length + 1,
    name,
    email,
    phone,
    date,
    time,
    guests: parseInt(guests),
    specialRequests: specialRequests || '',
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  mockData.reservations.push(newReservation);
  res.status(201).json(newReservation);
});

app.get('/api/reservations', (req, res) => {
  res.json(mockData.reservations);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
