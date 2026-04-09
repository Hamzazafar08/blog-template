// ===== BLOG DATA - EACH CATEGORY HAS 6+ ARTICLES =====
const articlesData = [
  // ========== TRAVEL ARTICLES (6 articles) ==========
  {
    id: 1,
    title: "Finding Serenity in the Swiss Alps",
    category: "travel",
    date: "March 15, 2025",
    author: "Sarah Chen",
    readTime: "6 min read",
    excerpt: "Hidden valleys, crystal-clear lakes, and the most breathtaking hiking trails I've ever experienced. Switzerland offers more than just chocolate and watches — it offers peace for the wandering soul...",
    image: "https://picsum.photos/id/104/400/250",
    imageAlt: "Mountain landscape with lake and pine trees, Swiss Alps travel photography"
  },
  {
    id: 2,
    title: "Tokyo After Dark: A Neon Wonderland",
    category: "travel",
    date: "February 22, 2025",
    author: "Yuki Tanaka",
    readTime: "9 min read",
    excerpt: "From Shibuya's bustling crossings to hidden jazz bars in Shinjuku, Tokyo's nightlife is an unforgettable experience. Discover the city that never sleeps — Japanese style...",
    image: "https://picsum.photos/id/91/400/250",
    imageAlt: "Night cityscape with neon lights, urban travel photography"
  },
  {
    id: 11,
    title: "Santorini Sunsets: A Greek Paradise",
    category: "travel",
    date: "March 28, 2025",
    author: "Nikos Papadopoulos",
    readTime: "7 min read",
    excerpt: "White-washed buildings, blue-domed churches, and the most stunning sunsets in the world. Santorini is a dream destination that exceeds every expectation...",
    image: "https://picsum.photos/id/15/400/250",
    imageAlt: "White buildings with blue domes overlooking ocean, Santorini Greece"
  },
  {
    id: 12,
    title: "Road Trip Along California's Highway 1",
    category: "travel",
    date: "March 20, 2025",
    author: "Sarah Chen",
    readTime: "10 min read",
    excerpt: "Cliffside roads, ocean views, and charming coastal towns. The Pacific Coast Highway is America's most scenic drive. Here's your ultimate road trip guide...",
    image: "https://picsum.photos/id/96/400/250",
    imageAlt: "Coastal highway with ocean view, California road trip"
  },
  {
    id: 13,
    title: "Exploring Ancient Temples of Kyoto",
    category: "travel",
    date: "March 12, 2025",
    author: "Yuki Tanaka",
    readTime: "8 min read",
    excerpt: "Golden pavilions, zen gardens, and thousand-year-old traditions. Kyoto is the cultural heart of Japan. Discover the most beautiful temples and shrines...",
    image: "https://picsum.photos/id/106/400/250",
    imageAlt: "Traditional Japanese temple with cherry blossoms, Kyoto"
  },
  {
    id: 14,
    title: "Safari Adventures in Tanzania",
    category: "travel",
    date: "March 5, 2025",
    author: "Michael Omondi",
    readTime: "11 min read",
    excerpt: "Witnessing the Great Migration, spotting the Big Five, and sleeping under African stars. Tanzania offers the ultimate wildlife experience...",
    image: "https://picsum.photos/id/128/400/250",
    imageAlt: "Giraffes on African savanna at sunset, Tanzania safari"
  },
  {
    id: 15,
    title: "Northern Lights in Iceland",
    category: "travel",
    date: "February 28, 2025",
    author: "Sarah Chen",
    readTime: "7 min read",
    excerpt: "Chasing the aurora borealis, soaking in geothermal pools, and exploring ice caves. Iceland is a land of fire and ice like no other...",
    image: "https://picsum.photos/id/119/400/250",
    imageAlt: "Northern lights over snowy landscape, Iceland aurora"
  },

  // ========== TECHNOLOGY ARTICLES (6 articles) ==========
  {
    id: 3,
    title: "The Future of AI in Everyday Life",
    category: "technology",
    date: "March 10, 2025",
    author: "Marcus Lee",
    readTime: "8 min read",
    excerpt: "From smart homes to personalized healthcare, artificial intelligence is reshaping how we live and work. Here's what you need to know about the AI revolution happening right now...",
    image: "https://picsum.photos/id/0/400/250",
    imageAlt: "Laptop on desk with coffee cup, technology and workspace concept"
  },
  {
    id: 8,
    title: "Digital Minimalism: Less Screen, More Life",
    category: "technology",
    date: "February 5, 2025",
    author: "Marcus Lee",
    readTime: "10 min read",
    excerpt: "We're connected more than ever, but are we happier? Digital minimalism offers a path to intentional technology use. Here's how to reclaim your time and attention...",
    image: "https://picsum.photos/id/20/400/250",
    imageAlt: "Person working on laptop with coffee, digital lifestyle"
  },
  {
    id: 16,
    title: "The Rise of Quantum Computing",
    category: "technology",
    date: "March 25, 2025",
    author: "Dr. Elena Volkov",
    readTime: "12 min read",
    excerpt: "Quantum computers promise to solve problems that would take classical computers millions of years. Here's what you need to know about this revolutionary technology...",
    image: "https://picsum.photos/id/96/400/250",
    imageAlt: "Abstract circuit board with glowing lights, quantum computing concept"
  },
  {
    id: 17,
    title: "5G and the Future of Connectivity",
    category: "technology",
    date: "March 18, 2025",
    author: "Marcus Lee",
    readTime: "6 min read",
    excerpt: "Faster speeds, lower latency, and connecting billions of devices. 5G is transforming industries from healthcare to autonomous vehicles...",
    image: "https://picsum.photos/id/184/400/250",
    imageAlt: "Cell tower against blue sky, 5G technology concept"
  },
  {
    id: 18,
    title: "Cybersecurity Tips for Remote Workers",
    category: "technology",
    date: "March 8, 2025",
    author: "Alex Morgan",
    readTime: "7 min read",
    excerpt: "With remote work here to stay, protecting your data is more important than ever. Learn essential security practices to stay safe online...",
    image: "https://picsum.photos/id/104/400/250",
    imageAlt: "Person typing on laptop with security lock icon, cybersecurity concept"
  },
  {
    id: 19,
    title: "The Evolution of Smart Home Technology",
    category: "technology",
    date: "February 25, 2025",
    author: "Jessica Wu",
    readTime: "9 min read",
    excerpt: "From smart speakers to automated lighting, the connected home is becoming smarter. Explore the latest innovations in home automation...",
    image: "https://picsum.photos/id/26/400/250",
    imageAlt: "Modern living room with smart home devices, technology lifestyle"
  },
  {
    id: 20,
    title: "Blockchain Beyond Cryptocurrency",
    category: "technology",
    date: "February 18, 2025",
    author: "Marcus Lee",
    readTime: "8 min read",
    excerpt: "Supply chain tracking, digital identity, and secure voting — blockchain has applications far beyond Bitcoin. Discover the technology's real potential...",
    image: "https://picsum.photos/id/121/400/250",
    imageAlt: "Digital blockchain network visualization, technology concept"
  },

  // ========== FOOD ARTICLES (6 articles) ==========
  {
    id: 4,
    title: "Secret Cafés of Melbourne's Laneways",
    category: "food",
    date: "March 5, 2025",
    author: "Emma Watson",
    readTime: "5 min read",
    excerpt: "Melbourne is famous for its coffee culture, but the real magic happens in hidden laneways. Join me as I discover the city's most Instagram-worthy and delicious secret spots...",
    image: "https://picsum.photos/id/30/400/250",
    imageAlt: "Colorful coffee and pastries on wooden table, food photography"
  },
  {
    id: 7,
    title: "Vegan Ramen: A Bowl of Pure Comfort",
    category: "food",
    date: "February 12, 2025",
    author: "Emma Watson",
    readTime: "4 min read",
    excerpt: "Rich broth, perfectly cooked noodles, and umami-packed toppings — vegan ramen has come a long way. Here's my favorite recipe that will satisfy any ramen lover...",
    image: "https://picsum.photos/id/127/400/250",
    imageAlt: "Bowl of ramen with vegetables, food photography"
  },
  {
    id: 21,
    title: "Authentic Italian Pizza at Home",
    category: "food",
    date: "March 22, 2025",
    author: "Marco Rossi",
    readTime: "8 min read",
    excerpt: "Thin crust, San Marzano tomatoes, and fresh mozzarella. Learn the secrets of Neapolitan pizza and make restaurant-quality pies in your own kitchen...",
    image: "https://picsum.photos/id/108/400/250",
    imageAlt: "Fresh Italian pizza with basil and cheese, food photography"
  },
  {
    id: 22,
    title: "Street Food Tour of Bangkok",
    category: "food",
    date: "March 15, 2025",
    author: "Emma Watson",
    readTime: "9 min read",
    excerpt: "Pad Thai, mango sticky rice, and spicy tom yum soup. Bangkok's street food scene is legendary. Come hungry as we explore the best stalls in the city...",
    image: "https://picsum.photos/id/119/400/250",
    imageAlt: "Various Thai street food dishes on market stall, food photography"
  },
  {
    id: 23,
    title: "Sourdough Baking for Beginners",
    category: "food",
    date: "March 8, 2025",
    author: "Sarah Mitchell",
    readTime: "10 min read",
    excerpt: "Crusty, tangy, and incredibly rewarding. Learn how to create and maintain your own sourdough starter and bake beautiful artisan bread at home...",
    image: "https://picsum.photos/id/112/400/250",
    imageAlt: "Freshly baked sourdough bread on wooden board, baking photography"
  },
  {
    id: 24,
    title: "Farm-to-Table Restaurants in California",
    category: "food",
    date: "February 28, 2025",
    author: "Jessica Wu",
    readTime: "7 min read",
    excerpt: "From Napa Valley to Los Angeles, California's farm-to-table movement celebrates fresh, local ingredients. Discover the best sustainable dining experiences...",
    image: "https://picsum.photos/id/114/400/250",
    imageAlt: "Fresh vegetables at farmers market, farm to table concept"
  },
  {
    id: 25,
    title: "Decadent French Pastry Workshop",
    category: "food",
    date: "February 20, 2025",
    author: "Emma Watson",
    readTime: "6 min read",
    excerpt: "Croissants, éclairs, and macarons — French pastries are an art form. Join me as I learn from a Parisian pâtissier and master the techniques...",
    image: "https://picsum.photos/id/129/400/250",
    imageAlt: "Assorted French pastries on display, dessert photography"
  },

  // ========== LIFESTYLE ARTICLES (6 articles) ==========
  {
    id: 5,
    title: "Mindful Morning Routines That Changed My Life",
    category: "lifestyle",
    date: "February 28, 2025",
    author: "David Kim",
    readTime: "7 min read",
    excerpt: "Waking up just 30 minutes earlier transformed my productivity, mental health, and overall happiness. Here are 5 simple habits that anyone can adopt for a better morning...",
    image: "https://picsum.photos/id/26/400/250",
    imageAlt: "Person practicing yoga on beach at sunset, wellness lifestyle"
  },
  {
    id: 10,
    title: "Slow Living in a Fast-Paced World",
    category: "lifestyle",
    date: "January 20, 2025",
    author: "David Kim",
    readTime: "6 min read",
    excerpt: "Rejecting hustle culture doesn't mean being lazy. Slow living is about intentionality, presence, and finding joy in everyday moments. Here's how to start...",
    image: "https://picsum.photos/id/169/400/250",
    imageAlt: "Sunset over calm water, peaceful lifestyle photography"
  },
  {
    id: 26,
    title: "The Art of Journaling for Mental Clarity",
    category: "lifestyle",
    date: "March 20, 2025",
    author: "Sophia Bennett",
    readTime: "5 min read",
    excerpt: "Putting pen to paper can reduce anxiety, boost creativity, and help process emotions. Discover different journaling techniques that work for you...",
    image: "https://picsum.photos/id/99/400/250",
    imageAlt: "Open journal with pen and coffee, journaling and reflection"
  },
  {
    id: 27,
    title: "Creating a Capsule Wardrobe",
    category: "lifestyle",
    date: "March 12, 2025",
    author: "David Kim",
    readTime: "8 min read",
    excerpt: "Less clutter, more style. A capsule wardrobe saves time, money, and mental energy. Here's how to build a versatile closet with just 30 pieces...",
    image: "https://picsum.photos/id/20/400/250",
    imageAlt: "Organized closet with minimal clothing, capsule wardrobe concept"
  },
  {
    id: 28,
    title: "Meditation for Absolute Beginners",
    category: "lifestyle",
    date: "March 5, 2025",
    author: "Lila Sharma",
    readTime: "6 min read",
    excerpt: "You don't need to sit cross-legged for hours. Meditation can be simple, accessible, and life-changing. Start with just 5 minutes a day...",
    image: "https://picsum.photos/id/125/400/250",
    imageAlt: "Person meditating in nature, mindfulness and wellness"
  },
  {
    id: 29,
    title: "Decluttering Your Digital Life",
    category: "lifestyle",
    date: "February 25, 2025",
    author: "David Kim",
    readTime: "7 min read",
    excerpt: "Unsubscribe from spam, organize your files, and clean up your phone. Digital decluttering reduces stress and improves focus. Here's how to do it...",
    image: "https://picsum.photos/id/0/400/250",
    imageAlt: "Organized smartphone apps and files, digital organization concept"
  },
  {
    id: 30,
    title: "Building Better Sleep Habits",
    category: "lifestyle",
    date: "February 15, 2025",
    author: "Sophia Bennett",
    readTime: "9 min read",
    excerpt: "Quality sleep is the foundation of good health. Learn evidence-based strategies to improve your sleep hygiene and wake up feeling refreshed...",
    image: "https://picsum.photos/id/85/400/250",
    imageAlt: "Peaceful bedroom with natural light, sleep wellness concept"
  },

  // ========== ARTS ARTICLES (6 articles) ==========
  {
    id: 6,
    title: "Rediscovering Classical Music in Digital Age",
    category: "arts",
    date: "February 18, 2025",
    author: "Lisa Rodriguez",
    readTime: "6 min read",
    excerpt: "Streaming platforms and YouTube have made classical music more accessible than ever. Here's how a new generation is falling in love with Beethoven, Mozart, and beyond...",
    image: "https://picsum.photos/id/42/400/250",
    imageAlt: "Piano interior with sheet music, music and arts concept"
  },
  {
    id: 9,
    title: "Watercolor Painting for Beginners",
    category: "arts",
    date: "January 28, 2025",
    author: "Lisa Rodriguez",
    readTime: "7 min read",
    excerpt: "You don't need expensive supplies to start painting. Watercolor is forgiving, meditative, and perfect for beginners. Learn the basics and find your creative voice...",
    image: "https://picsum.photos/id/96/400/250",
    imageAlt: "Watercolor paints and brushes on table, art supplies"
  },
  {
    id: 31,
    title: "The Renaissance Reimagined: Modern Art Movements",
    category: "arts",
    date: "March 24, 2025",
    author: "James Morrison",
    readTime: "10 min read",
    excerpt: "From Impressionism to Pop Art, explore how modern artists broke free from tradition and created revolutionary new ways of seeing the world...",
    image: "https://picsum.photos/id/105/400/250",
    imageAlt: "Colorful abstract painting in art gallery, modern art concept"
  },
  {
    id: 32,
    title: "Street Photography: Capturing Authentic Moments",
    category: "arts",
    date: "March 17, 2025",
    author: "Lisa Rodriguez",
    readTime: "8 min read",
    excerpt: "The world's best stories are happening right outside your door. Learn the art of street photography and capture the beauty of everyday life...",
    image: "https://picsum.photos/id/81/400/250",
    imageAlt: "Person taking photos on city street, street photography"
  },
  {
    id: 33,
    title: "Introduction to Calligraphy",
    category: "arts",
    date: "March 10, 2025",
    author: "Grace Chen",
    readTime: "6 min read",
    excerpt: "Beautiful handwriting is an art form worth preserving. Learn the basics of modern calligraphy and create stunning lettering for cards and gifts...",
    image: "https://picsum.photos/id/98/400/250",
    imageAlt: "Calligraphy pen and ink on paper, lettering art"
  },
  {
    id: 34,
    title: "Indie Films You Need to Watch",
    category: "arts",
    date: "March 2, 2025",
    author: "James Morrison",
    readTime: "9 min read",
    excerpt: "Beyond Hollywood blockbusters, independent cinema offers unique stories and fresh perspectives. Here are 10 indie gems that will stay with you...",
    image: "https://picsum.photos/id/111/400/250",
    imageAlt: "Vintage movie camera and film reel, cinema arts"
  },
  {
    id: 35,
    title: "Pottery for Relaxation",
    category: "arts",
    date: "February 22, 2025",
    author: "Lisa Rodriguez",
    readTime: "7 min read",
    excerpt: "Working with clay is meditative, tactile, and deeply satisfying. Discover how pottery can reduce stress and unleash your creative potential...",
    image: "https://picsum.photos/id/36/400/250",
    imageAlt: "Hands shaping clay on pottery wheel, ceramic art"
  }
];

// Category display names and descriptions
const categoryInfo = {
  all: { 
    title: "All Stories", 
    description: "Fresh articles from every category — curated just for you",
    icon: "📚"
  },
  travel: { 
    title: "✈️ Travel Stories", 
    description: "Adventures from around the globe — wanderlust awaits",
    icon: "✈️"
  },
  technology: { 
    title: "💻 Technology Insights", 
    description: "Latest trends, gadgets, and digital innovations",
    icon: "💻"
  },
  food: { 
    title: "🍝 Food & Cuisine", 
    description: "Delicious recipes, restaurant reviews, and culinary adventures",
    icon: "🍝"
  },
  lifestyle: { 
    title: "🌿 Lifestyle & Wellness", 
    description: "Mindfulness, productivity, and living your best life",
    icon: "🌿"
  },
  arts: { 
    title: "🎨 Arts & Culture", 
    description: "Music, painting, literature, and creative expression",
    icon: "🎨"
  }
};

// DOM Elements
const articlesGrid = document.getElementById('articlesGrid');
const categoryTitle = document.getElementById('categoryTitle');
const categoryDescription = document.getElementById('categoryDescription');
const emptyState = document.getElementById('emptyState');
const navLinks = document.querySelectorAll('.nav-link');
let currentCategory = 'all';

// Function to render articles based on selected category
function renderArticles(category) {
  // Filter articles by category
  let filteredArticles = articlesData;
  if (category !== 'all') {
    filteredArticles = articlesData.filter(article => article.category === category);
  }
  
  // Clear grid
  articlesGrid.innerHTML = '';
  
  // Show/hide empty state
  if (filteredArticles.length === 0) {
    emptyState.style.display = 'block';
    articlesGrid.style.display = 'none';
    return;
  }
  
  emptyState.style.display = 'none';
  articlesGrid.style.display = 'grid';
  
  // Render each article with animation delay
  filteredArticles.forEach((article, index) => {
    const articleCard = createArticleCard(article, index);
    articlesGrid.appendChild(articleCard);
  });
}

// Function to create article card HTML element
function createArticleCard(article, index) {
  const card = document.createElement('article');
  card.className = 'blog-card';
  card.style.animationDelay = `${index * 0.05}s`;
  
  // Get category icon
  const categoryIcon = categoryInfo[article.category]?.icon || "📌";
  
  card.innerHTML = `
    <div class="card-image">
      <img src="${article.image}" alt="${article.imageAlt}" loading="lazy">
      <span class="category">${categoryIcon} ${article.category}</span>
    </div>
    <div class="card-content">
      <h3>${article.title}</h3>
      <div class="post-meta">
        <span>📅 ${article.date}</span>
        <span>✏️ By ${article.author}</span>
        <span>⏱️ ${article.readTime}</span>
      </div>
      <p>${article.excerpt}</p>
      <a href="#" class="read-more" data-id="${article.id}">Continue Reading →</a>
    </div>
  `;
  
  // Add click event to read more link
  const readMoreLink = card.querySelector('.read-more');
  readMoreLink.addEventListener('click', (e) => {
    e.preventDefault();
    alert(`📖 Opening article: "${article.title}"\n\n📝 Author: ${article.author}\n📅 Published: ${article.date}\n⏱️ Reading time: ${article.readTime}\n\nIn a real implementation, this would link to: article.html?id=${article.id}`);
  });
  
  return card;
}

// Function to update active navigation state
function updateActiveNav(category) {
  navLinks.forEach(link => {
    const linkCategory = link.getAttribute('data-category');
    if (linkCategory === category) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Function to update header text based on category
function updateCategoryHeader(category) {
  const info = categoryInfo[category] || categoryInfo.all;
  categoryTitle.innerHTML = `${info.icon || "📚"} ${info.title}`;
  categoryDescription.textContent = info.description;
}

// Function to update article count display
function updateArticleCount(category) {
  let count = articlesData.length;
  if (category !== 'all') {
    count = articlesData.filter(article => article.category === category).length;
  }
  
  // Update count in header if element exists
  const countElement = document.getElementById('articleCount');
  if (countElement) {
    countElement.textContent = `${count} articles`;
  }
}

// Function to handle category change
function changeCategory(category) {
  currentCategory = category;
  updateActiveNav(category);
  updateCategoryHeader(category);
  updateArticleCount(category);
  renderArticles(category);
}

// ===== EVENT LISTENERS =====

// Navigation click handlers
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const category = link.getAttribute('data-category');
    changeCategory(category);
    
    // Smooth scroll to articles section
    document.querySelector('.blog-container').scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  });
});

// // Mobile menu toggle
// const mobileMenuBtn = document.getElementById('mobileMenuBtn');
// const mainNav = document.querySelector('.main-nav');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
  });
}

// Close mobile menu when a nav link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      mainNav.classList.remove('active');
    }
  });
});

// Newsletter form submission
// const newsletterForm = document.getElementById('newsletterForm');
// if (newsletterForm) {
//   newsletterForm.addEventListener('submit', (e) => {
//     e.preventDefault();
//     const emailInput = newsletterForm.querySelector('input[type="email"]');
//     const email = emailInput.value.trim();
    
//     if (email && email.includes('@') && email.includes('.')) {
//       alert(`✅ Thank you for subscribing!\n📧 ${email}\n\nYou'll receive our latest updates every week.`);
//       emailInput.value = '';
//     } else {
//       alert('⚠️ Please enter a valid email address (e.g., name@example.com)');
//     }
//   });
// }

// Initialize with all articles
changeCategory('all');

console.log(`📊 Blog loaded with ${articlesData.length} total articles!`);
console.log(`📈 Category breakdown:`);
console.log(`   Travel: ${articlesData.filter(a => a.category === 'travel').length} articles`);
console.log(`   Technology: ${articlesData.filter(a => a.category === 'technology').length} articles`);
console.log(`   Food: ${articlesData.filter(a => a.category === 'food').length} articles`);
console.log(`   Lifestyle: ${articlesData.filter(a => a.category === 'lifestyle').length} articles`);
console.log(`   Arts: ${articlesData.filter(a => a.category === 'arts').length} articles`);

// // DOM Elements
// const articlesGrid = document.getElementById('articlesGrid');
// const categoryTitle = document.getElementById('categoryTitle');
// const categoryDescription = document.getElementById('categoryDescription');
// const emptyState = document.getElementById('emptyState');
// const navLinks = document.querySelectorAll('.nav-link');
// let currentCategory = 'all';

// Function to render articles based on selected category
function renderArticles(category) {
  // Filter articles by category
  let filteredArticles = articlesData;
  if (category !== 'all') {
    filteredArticles = articlesData.filter(article => article.category === category);
  }
  
  // Clear grid
  articlesGrid.innerHTML = '';
  
  // Show/hide empty state
  if (filteredArticles.length === 0) {
    emptyState.style.display = 'block';
    articlesGrid.style.display = 'none';
    return;
  }
  
  emptyState.style.display = 'none';
  articlesGrid.style.display = 'grid';
  
  // Render each article
  filteredArticles.forEach(article => {
    const articleCard = createArticleCard(article);
    articlesGrid.appendChild(articleCard);
  });
}

// Function to create article card HTML element
function createArticleCard(article) {
  const card = document.createElement('article');
  card.className = 'blog-card';
  
  card.innerHTML = `
    <div class="card-image">
      <img src="${article.image}" alt="${article.imageAlt}" loading="lazy">
      <span class="category">${article.category}</span>
    </div>
    <div class="card-content">
      <h3>${article.title}</h3>
      <div class="post-meta">
        <span>📅 ${article.date}</span>
        <span>✏️ By ${article.author}</span>
        <span>⏱️ ${article.readTime}</span>
      </div>
      <p>${article.excerpt}</p>
      <a href="#" class="read-more" data-id="${article.id}">Read More →</a>
    </div>
  `;
  
  // Add click event to read more link
  const readMoreLink = card.querySelector('.read-more');
  readMoreLink.addEventListener('click', (e) => {
    e.preventDefault();
    alert(`📖 Opening article: "${article.title}"\n\nIn a real implementation, this would link to: article.html?id=${article.id}`);
  });
  
  return card;
}

// Function to update active navigation state
function updateActiveNav(category) {
  navLinks.forEach(link => {
    const linkCategory = link.getAttribute('data-category');
    if (linkCategory === category) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Function to update header text based on category
function updateCategoryHeader(category) {
  const info = categoryInfo[category] || categoryInfo.all;
  categoryTitle.textContent = info.title;
  categoryDescription.textContent = info.description;
}

// Function to handle category change
function changeCategory(category) {
  currentCategory = category;
  updateActiveNav(category);
  updateCategoryHeader(category);
  renderArticles(category);
}

// ===== EVENT LISTENERS =====

// Navigation click handlers
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const category = link.getAttribute('data-category');
    changeCategory(category);
    
    // Smooth scroll to articles section
    document.querySelector('.blog-container').scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  });
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.querySelector('.main-nav');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
  });
}

// Close mobile menu when a nav link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      mainNav.classList.remove('active');
    }
  });
});

// Newsletter form submission
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    
    if (email && email.includes('@')) {
      alert(`✅ Thank you for subscribing!\n📧 ${email}\nYou'll receive our latest updates.`);
      emailInput.value = '';
    } else {
      alert('⚠️ Please enter a valid email address.');
    }
  });
}

// Initialize with all articles
changeCategory('all');

console.log('Blog template with category filtering loaded!');