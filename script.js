// Game Catalog (Variety of Genres + External Store/Official Links)
const gamesData = [
    {
        id: 'gta6',
        title: 'Grand Theft Auto VI',
        genre: 'Action / Open World',
        description: 'The wait is over. Experience the neon-soaked streets of Vice City in the biggest game of 2026.',
        price: 69.99,
        // Official Grand Theft Auto VI cover artwork from Rockstar Games.
        img: 'https://www.rockstargames.com/VI/_next/static/media/Official_Cover_Art_landscape.12.uu2irr.2_a.jpg?akim=1&imdensity=1&imwidth=3840',
        fallbackImg: 'https://www.rockstargames.com/VI/_next/static/media/Jason_Lucia_Rooftop_landscape.0c6p5do~-8~7..jpg?akim=1&imdensity=1&imwidth=3840',
        externalUrl: 'https://www.rockstargames.com/VI',
        externalLabel: 'Official Site ↗',
        preorder: true,
        featured: true
    },
    {
        id: 'cyberpunk',
        title: 'Cyberpunk 2077',
        genre: 'Sci-Fi RPG',
        description: 'Welcome to Night City. An open-world, action-adventure RPG set in a dark future.',
        price: 59.99,
        img: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg',
        externalUrl: 'https://store.steampowered.com/app/1091500',
        externalLabel: 'Steam Store ↗',
        featured: true
    },
    {
        id: 'eldenring',
        title: 'Elden Ring',
        genre: 'Action RPG',
        description: 'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring.',
        price: 59.99,
        img: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg',
        externalUrl: 'https://store.steampowered.com/app/1245620',
        externalLabel: 'Steam Store ↗',
        featured: true
    },
    {
        id: 'gta5',
        title: 'Grand Theft Auto V',
        genre: 'Action / Open World',
        description: 'Explore the criminal underworld of Los Santos and Blaine County.',
        price: 29.99,
        img: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg',
        externalUrl: 'https://store.steampowered.com/app/271590',
        externalLabel: 'Steam Store ↗'
    },
    {
        id: 'cod',
        title: 'Call of Duty',
        genre: 'FPS / Shooter',
        description: 'Dominate the battlefield in fast-paced tactical multiplayer combat.',
        price: 69.99,
        img: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1938090/header.jpg',
        externalUrl: 'https://store.steampowered.com/app/1938090',
        externalLabel: 'Steam Store ↗'
    },
    {
        id: 'rdr2',
        title: 'Red Dead Redemption 2',
        genre: 'Adventure / Western',
        description: 'An epic tale of life in America’s unforgiving heartland.',
        price: 59.99,
        img: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg',
        externalUrl: 'https://store.steampowered.com/app/1174180',
        externalLabel: 'Steam Store ↗'
    },
    {
        id: 'apex',
        title: 'Apex Legends',
        genre: 'Free-to-Play / Battle Royale',
        description: 'Conquer with character in this high-octane, squad-based hero shooter.',
        price: 0,
        img: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172470/header.jpg',
        externalUrl: 'https://store.steampowered.com/app/1172470',
        externalLabel: 'Steam Store ↗'
    },
    {
        id: 'bg3',
        title: "Baldur's Gate 3",
        genre: 'Fantasy RPG',
        description: 'Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal.',
        price: 59.99,
        img: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg',
        externalUrl: 'https://store.steampowered.com/app/1086940',
        externalLabel: 'Steam Store ↗'
    },
    {
        id: 'forza5',
        title: 'Forza Horizon 5',
        genre: 'Racing / Simulation',
        description: 'Lead breathtaking expeditions across the vibrant, ever-evolving landscapes of Mexico.',
        price: 59.99,
        img: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg',
        externalUrl: 'https://store.steampowered.com/app/1551360',
        externalLabel: 'Steam Store ↗'
    },
    {
        id: 're4',
        title: 'Resident Evil 4',
        genre: 'Survival Horror',
        description: 'Survival is just the beginning. Reimagined horror with modernized gameplay.',
        price: 39.99,
        img: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg',
        externalUrl: 'https://store.steampowered.com/app/2050650',
        externalLabel: 'Steam Store ↗'
    },
    {
        id: 'hollowknight',
        title: 'Hollow Knight',
        genre: 'Indie / Metroidvania',
        description: 'Forge your own path through a vast ruined kingdom of insects and heroes.',
        price: 14.99,
        img: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/header.jpg',
        externalUrl: 'https://store.steampowered.com/app/367520',
        externalLabel: 'Steam Store ↗'
    },
    {
        id: 'stardew',
        title: 'Stardew Valley',
        genre: 'Indie / Cozy Sim',
        description: 'Turn overgrown fields into a thriving farm and build a new life in Pelican Town.',
        price: 14.99,
        img: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg',
        externalUrl: 'https://store.steampowered.com/app/413150',
        externalLabel: 'Steam Store ↗'
    },
    {
        id: 'cs2',
        title: 'Counter-Strike 2',
        genre: 'Free-to-Play / Tactical FPS',
        description: 'The iconic competitive shooter rebuilt with upgraded visuals and responsive smoke.',
        price: 0,
        img: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/header.jpg',
        externalUrl: 'https://store.steampowered.com/app/730',
        externalLabel: 'Steam Store ↗'
    },
    {
        id: 'witcher3',
        title: 'The Witcher 3: Wild Hunt',
        genre: 'Fantasy RPG',
        description: 'Play as Geralt of Rivia, a monster slayer for hire in a war-torn open world.',
        price: 39.99,
        img: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg',
        externalUrl: 'https://store.steampowered.com/app/292030',
        externalLabel: 'Steam Store ↗'
    }
];

// Persistent State
let cart = JSON.parse(localStorage.getItem('redzoneCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('redzoneWishlist')) || [];

function saveState() {
    localStorage.setItem('redzoneCart', JSON.stringify(cart));
    localStorage.setItem('redzoneWishlist', JSON.stringify(wishlist));
}

function formatPrice(price) {
    return price === 0 ? 'FREE' : '$' + price.toFixed(2);
}

// Image fallbacks: try a second Steam CDN, then show a local REDZONE artwork tile.
function createGameImagePlaceholder(title) {
    const safeTitle = String(title || 'Game').replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
    }[character]));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="215" viewBox="0 0 460 215">
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#301616"/><stop offset="1" stop-color="#111111"/></linearGradient></defs>
        <rect width="460" height="215" fill="url(#bg)"/>
        <path d="M350 0h110v215H245z" fill="#ff3b3b" opacity=".13"/>
        <path d="M0 175L460 65v28L0 203z" fill="#ff3b3b" opacity=".12"/>
        <text x="24" y="42" fill="#ff6565" font-family="Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="3">REDZONE GAMING</text>
        <text x="24" y="126" fill="#ffffff" font-family="Arial,sans-serif" font-size="23" font-weight="700">${safeTitle}</text>
        <text x="24" y="157" fill="#aaaaaa" font-family="Arial,sans-serif" font-size="11" letter-spacing="2">GAME ARTWORK</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function handleGameImageError(img, gameId) {
    const game = gamesData.find(item => item.id === gameId);
    if (!game) {
        img.onerror = null;
        img.src = createGameImagePlaceholder('REDZONE GAME');
        return;
    }

    // Use a second genuine artwork/CDN URL before showing the local fallback.
    if (!img.dataset.gameArtworkFallbackTried) {
        img.dataset.gameArtworkFallbackTried = 'true';
        const fallbackUrl = game.fallbackImg || game.img.replace(
            'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/',
            'https://cdn.cloudflare.steamstatic.com/steam/apps/'
        );
        if (fallbackUrl && fallbackUrl !== img.src) {
            img.src = fallbackUrl;
            return;
        }
    }

    img.onerror = null;
    img.src = createGameImagePlaceholder(game.title);
}

// Toast helper
let toastTimer;
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2600);
}

// Build a single Game Card HTML
function createGameCard(game) {
    const inCart = cart.includes(game.id);
    const inWishlist = wishlist.includes(game.id);

    let buyLabel = game.preorder ? 'Pre-Load Now' : (game.price === 0 ? 'Add Free' : 'Add to Cart');
    if (inCart) buyLabel = '✓ In Cart';

    const buyBtnClass = inCart
        ? 'btn btn-secondary'
        : (game.preorder ? 'btn btn-preorder' : 'btn');

    const wishBtnClass = inWishlist ? 'btn btn-wishlisted' : 'btn btn-secondary';
    const wishLabel = inWishlist ? '♥ Wishlisted' : '♡ Wishlist';

    return `
        <div class="game-card" data-title="${game.title.toLowerCase()}" data-genre="${game.genre.toLowerCase()}">
            <img src="${game.img}" style="${game.imgStyle || ''}" alt="${game.title}" loading="lazy" onerror="handleGameImageError(this, '${game.id}')">
            <div class="game-info">
                <div class="game-meta-top">
                    <span class="game-genre">${game.genre}</span>
                    <a href="${game.externalUrl}" target="_blank" rel="noopener noreferrer" class="external-link">${game.externalLabel || 'Official Page ↗'}</a>
                </div>
                <h3>${game.title}</h3>
                <p>${game.description}</p>
                <div class="price ${game.price === 0 ? 'free' : ''}">${formatPrice(game.price)}</div>
                <div class="card-actions">
                    <button class="${buyBtnClass}" onclick="addToCart('${game.id}')">${buyLabel}</button>
                    <button class="${wishBtnClass}" onclick="toggleWishlist('${game.id}')">${wishLabel}</button>
                </div>
            </div>
        </div>
    `;
}

// Render Featured & Store Grids
function renderGames() {
    const featuredEl = document.getElementById('featuredList');
    const storeEl = document.getElementById('gameList');

    featuredEl.innerHTML = gamesData
        .filter(g => g.featured)
        .map(createGameCard)
        .join('');

    storeEl.innerHTML = gamesData
        .map(createGameCard)
        .join('');

    searchGames();
}

// Render Profile Cart & Wishlist Sections
function renderProfileLists() {
    // Update Nav Badge
    const navBadge = document.getElementById('navCartCount');
    if (cart.length > 0) {
        navBadge.textContent = cart.length;
        navBadge.style.display = 'inline-block';
    } else {
        navBadge.style.display = 'none';
    }

    // Render Cart
    const cartContainer = document.getElementById('profileCartContainer');
    const cartCountLabel = document.getElementById('cartCountLabel');
    const cartGames = cart.map(id => gamesData.find(g => g.id === id)).filter(Boolean);

    cartCountLabel.textContent = `${cartGames.length} ${cartGames.length === 1 ? 'item' : 'items'}`;

    if (cartGames.length === 0) {
        cartContainer.innerHTML = `
            <p class="empty-state">Your cart is currently empty. Browse the store to add games!</p>
            <button class="btn btn-sm" onclick="showPage('store')">Go to Store</button>
        `;
    } else {
        const total = cartGames.reduce((sum, g) => sum + g.price, 0);
        const itemsHtml = cartGames.map(game => `
            <div class="profile-item">
                <div class="profile-item-left">
                    <img src="${game.img}" style="${game.imgStyle || ''}" alt="${game.title}" loading="lazy" onerror="handleGameImageError(this, '${game.id}')">
                    <div class="profile-item-details">
                        <h4>${game.title}</h4>
                        <span>${game.genre} • <a href="${game.externalUrl}" target="_blank" rel="noopener noreferrer" class="external-link">${game.externalLabel}</a></span>
                    </div>
                </div>
                <div class="profile-item-actions">
                    <span class="profile-item-price">${formatPrice(game.price)}</span>
                    <button class="btn btn-secondary btn-sm" onclick="removeFromCart('${game.id}')">Remove</button>
                </div>
            </div>
        `).join('');

        cartContainer.innerHTML = `
            <div class="profile-list">${itemsHtml}</div>
            <div class="cart-summary">
                <div class="cart-total">Total: <span>$${total.toFixed(2)}</span></div>
                <div class="card-actions">
                    <button class="btn btn-secondary btn-sm" onclick="clearCart()">Clear Cart</button>
                    <button class="btn btn-sm" onclick="checkoutCart()">Checkout</button>
                </div>
            </div>
        `;
    }

    // Render Wishlist
    const wishlistContainer = document.getElementById('profileWishlistContainer');
    const wishlistCountLabel = document.getElementById('wishlistCountLabel');
    const wishlistGames = wishlist.map(id => gamesData.find(g => g.id === id)).filter(Boolean);

    wishlistCountLabel.textContent = `${wishlistGames.length} ${wishlistGames.length === 1 ? 'item' : 'items'}`;

    if (wishlistGames.length === 0) {
        wishlistContainer.innerHTML = `
            <p class="empty-state">No games in your wishlist yet. Click "♡ Wishlist" on any game to save it for later.</p>
            <button class="btn btn-sm" onclick="showPage('store')">Discover Games</button>
        `;
    } else {
        const itemsHtml = wishlistGames.map(game => `
            <div class="profile-item">
                <div class="profile-item-left">
                    <img src="${game.img}" style="${game.imgStyle || ''}" alt="${game.title}" loading="lazy" onerror="handleGameImageError(this, '${game.id}')">
                    <div class="profile-item-details">
                        <h4>${game.title}</h4>
                        <span>${game.genre} • <a href="${game.externalUrl}" target="_blank" rel="noopener noreferrer" class="external-link">${game.externalLabel}</a></span>
                    </div>
                </div>
                <div class="profile-item-actions">
                    <span class="profile-item-price">${formatPrice(game.price)}</span>
                    <button class="btn btn-sm" onclick="moveWishlistToCart('${game.id}')">Add to Cart</button>
                    <button class="btn btn-secondary btn-sm" onclick="toggleWishlist('${game.id}')">Remove</button>
                </div>
            </div>
        `).join('');

        wishlistContainer.innerHTML = `<div class="profile-list">${itemsHtml}</div>`;
    }
}

// Cart Actions
function addToCart(gameId) {
    const game = gamesData.find(g => g.id === gameId);
    if (!game) return;

    if (cart.includes(gameId)) {
        showToast(`${game.title} is already in your cart.`);
        return;
    }

    cart.push(gameId);
    saveState();
    renderGames();
    renderProfileLists();

    if (game.id === 'gta6') {
        showToast('GTA VI added to your cart! Pre-load ready after checkout.');
    } else {
        showToast(`Added ${game.title} to your cart!`);
    }
}

function removeFromCart(gameId) {
    const game = gamesData.find(g => g.id === gameId);
    cart = cart.filter(id => id !== gameId);
    saveState();
    renderGames();
    renderProfileLists();
    if (game) showToast(`Removed ${game.title} from your cart.`);
}

function clearCart() {
    cart = [];
    saveState();
    renderGames();
    renderProfileLists();
    showToast('Cart cleared.');
}

function checkoutCart() {
    if (cart.length === 0) return;
    const count = cart.length;
    cart = [];
    saveState();
    renderGames();
    renderProfileLists();
    showToast(`Order complete! ${count} ${count === 1 ? 'game' : 'games'} added to your REDZONE library.`);
}

// Wishlist Actions
function toggleWishlist(gameId) {
    const game = gamesData.find(g => g.id === gameId);
    if (!game) return;

    if (wishlist.includes(gameId)) {
        wishlist = wishlist.filter(id => id !== gameId);
        showToast(`Removed ${game.title} from your wishlist.`);
    } else {
        wishlist.push(gameId);
        showToast(`Added ${game.title} to your wishlist!`);
    }

    saveState();
    renderGames();
    renderProfileLists();
}

function moveWishlistToCart(gameId) {
    if (!cart.includes(gameId)) {
        cart.push(gameId);
    }
    wishlist = wishlist.filter(id => id !== gameId);
    saveState();
    renderGames();
    renderProfileLists();

    const game = gamesData.find(g => g.id === gameId);
    if (game) showToast(`Moved ${game.title} from Wishlist to Cart!`);
}

// Live Clock Feature
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    document.getElementById('liveClock').textContent = timeString;
}
setInterval(updateClock, 1000);
updateClock();

// Page Navigation Logic
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('active-link');
    });

    document.getElementById(pageId).classList.add('active');
    
    const clickedLink = Array.from(document.querySelectorAll('nav a')).find(a => a.getAttribute('onclick') === `showPage('${pageId}')`);
    if (clickedLink) clickedLink.classList.add('active-link');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Search Feature (matches title or genre)
function searchGames() {
    const input = document.getElementById('gameSearch');
    if (!input) return;
    const query = input.value.toLowerCase();
    const games = document.querySelectorAll('#gameList .game-card');

    games.forEach(game => {
        const title = game.getAttribute('data-title') || '';
        const genre = game.getAttribute('data-genre') || '';
        game.style.display = (title.includes(query) || genre.includes(query)) ? '' : 'none';
    });
}

function saveProfile() {
    let name = document.getElementById('username').value.trim();
    if (name === '') {
        showToast('Please enter a GamerTag!');
        return;
    }
    localStorage.setItem('redzoneUsername', name);
    document.getElementById('profileResult').textContent = 'Profile updated! Welcome back, ' + name + '.';
    showToast('GamerTag saved!');
}

function sendSupport() {
    let name = document.getElementById('supportName').value.trim();
    let email = document.getElementById('supportEmail').value.trim();
    let message = document.getElementById('supportMessage').value.trim();

    if (!name || !email || !message) {
        showToast('Please complete all fields before submitting.');
        return;
    }

    showToast('Thanks ' + name + '! Your ticket has been submitted to REDZONE Support.');
    document.getElementById('supportName').value = '';
    document.getElementById('supportEmail').value = '';
    document.getElementById('supportMessage').value = '';
}



// REDZONE Community (local demo data, stored in this browser)
const communitySeedPosts = [
    {
        id: 'seed-1', author: 'NovaRush', category: 'Looking for Squad',
        title: 'Need two players for a chill ranked session',
        body: 'Looking for a couple of teammates who use callouts and keep comms positive. No pressure — just trying to improve and have fun. Drop your platform below!',
        time: 'Community pick', likes: 12, liked: false
    },
    {
        id: 'seed-2', author: 'PixelMedic', category: 'Tips & Guides',
        title: 'A small tip that made my aim feel smoother',
        body: 'Try changing only one sensitivity setting at a time, then spend a few matches getting used to it. Constantly changing everything makes it hard to tell what is actually helping.',
        time: 'Community tip', likes: 8, liked: false
    },
    {
        id: 'seed-3', author: 'GhostFrame', category: 'Highlights',
        title: 'That one-in-a-million comeback feeling 🔥',
        body: 'We were down to the last player, somehow turned the round around and won with seconds left. What is the clutch moment you still talk about?',
        time: 'Featured discussion', likes: 19, liked: false
    },
    {
        id: 'seed-4', author: 'RogueOrbit', category: 'General Chat',
        title: 'What game are you putting the most hours into?',
        body: 'I keep jumping between open-world games and co-op adventures. Looking for something new to get stuck into — what are you playing this week?',
        time: 'Community chat', likes: 5, liked: false
    }
];
let communityPosts = loadCommunityPosts();
let communityFilter = 'All Posts';
let communityJoined = loadCommunityList('redzoneCommunityJoined');
let communityEvents = loadCommunityList('redzoneCommunityEvents');

function loadCommunityPosts() {
    try {
        const saved = JSON.parse(localStorage.getItem('redzoneCommunityPosts'));
        return Array.isArray(saved) ? saved : [...communitySeedPosts];
    } catch (error) {
        return [...communitySeedPosts];
    }
}
function loadCommunityList(key) {
    try {
        const saved = JSON.parse(localStorage.getItem(key));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}
function saveCommunityState() {
    localStorage.setItem('redzoneCommunityPosts', JSON.stringify(communityPosts));
    localStorage.setItem('redzoneCommunityJoined', JSON.stringify(communityJoined));
    localStorage.setItem('redzoneCommunityEvents', JSON.stringify(communityEvents));
}
function escapeCommunityHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[character]));
}
function communityInitials(name) {
    return String(name || 'G').trim().split(/\s+/).slice(0, 2).map(part => part.charAt(0).toUpperCase()).join('') || 'G';
}
function renderCommunityFeed() {
    const feed = document.getElementById('communityFeed');
    if (!feed) return;
    const search = (document.getElementById('communitySearch')?.value || '').trim().toLowerCase();
    const visiblePosts = [...communityPosts].filter(post => {
        const matchesFilter = communityFilter === 'All Posts' || post.category === communityFilter;
        const searchable = `${post.title} ${post.body} ${post.author} ${post.category}`.toLowerCase();
        return matchesFilter && searchable.includes(search);
    });
    document.getElementById('communityPostCount').textContent = communityPosts.length;
    document.getElementById('communityMemberCount').textContent = communityJoined.length;
    if (!visiblePosts.length) {
        feed.innerHTML = '<div class="community-empty">No discussions found. Start the next conversation!</div>';
        return;
    }
    feed.innerHTML = visiblePosts.map(post => `
        <article class="community-post">
            <div class="community-post-top">
                <div class="community-author">
                    <div class="community-avatar">${escapeCommunityHTML(communityInitials(post.author))}</div>
                    <div><strong>${escapeCommunityHTML(post.author)}</strong><span>${escapeCommunityHTML(post.time || 'Just now')}</span></div>
                </div>
                <span class="community-tag">${escapeCommunityHTML(post.category)}</span>
            </div>
            <h4>${escapeCommunityHTML(post.title)}</h4>
            <div class="community-post-body">${escapeCommunityHTML(post.body)}</div>
            <div class="community-post-actions">
                <button class="community-action ${post.liked ? 'liked' : ''}" onclick="toggleCommunityLike('${escapeCommunityHTML(post.id)}')">${post.liked ? '♥' : '♡'} ${Number(post.likes) || 0} likes</button>
                <span class="community-action" aria-label="Discussion">💬 Join the conversation</span>
            </div>
        </article>
    `).join('');
}
function setCommunityFilter(filter, button) {
    communityFilter = filter;
    document.querySelectorAll('.community-filter').forEach(item => item.classList.remove('active'));
    if (button) button.classList.add('active');
    renderCommunityFeed();
}
function createCommunityPost() {
    const titleInput = document.getElementById('communityPostTitle');
    const bodyInput = document.getElementById('communityPostBody');
    const categoryInput = document.getElementById('communityPostCategory');
    const title = titleInput.value.trim();
    const body = bodyInput.value.trim();
    if (!title || !body) {
        showToast('Add a title and message before posting.');
        return;
    }
    const author = (localStorage.getItem('redzoneUsername') || 'New Player').trim();
    communityPosts.unshift({
        id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        author: author || 'New Player', category: categoryInput.value,
        title, body, time: 'Just now', likes: 0, liked: false
    });
    saveCommunityState();
    titleInput.value = '';
    bodyInput.value = '';
    communityFilter = 'All Posts';
    document.querySelectorAll('.community-filter').forEach(item => item.classList.toggle('active', item.textContent.trim() === 'All Posts'));
    renderCommunityFeed();
    showToast('Your post is now in the REDZONE feed!');
}
function toggleCommunityLike(postId) {
    const post = communityPosts.find(item => item.id === postId);
    if (!post) return;
    post.liked = !post.liked;
    post.likes = Math.max(0, (Number(post.likes) || 0) + (post.liked ? 1 : -1));
    saveCommunityState();
    renderCommunityFeed();
}
function renderCommunityJoins() {
    document.querySelectorAll('.community-join[data-channel]').forEach(button => {
        const joined = communityJoined.includes(button.dataset.channel);
        button.classList.toggle('joined', joined);
        button.textContent = joined ? 'Joined ✓' : 'Join';
    });
    document.querySelectorAll('.community-join[data-event]').forEach(button => {
        const joined = communityEvents.includes(button.dataset.event);
        button.classList.toggle('joined', joined);
        button.textContent = joined ? 'Going ✓' : (button.dataset.event === 'Friday Squad Night' ? "I'm in" : button.dataset.event === 'Clip of the Week' ? 'Count me in' : 'Join event');
    });
    const memberCount = document.getElementById('communityMemberCount');
    if (memberCount) memberCount.textContent = communityJoined.length;
}
function toggleCommunityJoin(button) {
    const channel = button.dataset.channel;
    communityJoined = communityJoined.includes(channel)
        ? communityJoined.filter(item => item !== channel)
        : [...communityJoined, channel];
    saveCommunityState();
    renderCommunityJoins();
    showToast(communityJoined.includes(channel) ? `Joined ${channel}!` : `Left ${channel}.`);
}
function toggleCommunityEvent(button) {
    const eventName = button.dataset.event;
    communityEvents = communityEvents.includes(eventName)
        ? communityEvents.filter(item => item !== eventName)
        : [...communityEvents, eventName];
    saveCommunityState();
    renderCommunityJoins();
    showToast(communityEvents.includes(eventName) ? `You're on the list for ${eventName}!` : `You're no longer signed up for ${eventName}.`);
}

// Initialize on load
window.addEventListener('DOMContentLoaded', () => {
    let savedName = localStorage.getItem('redzoneUsername');
    if (savedName) {
        document.getElementById('username').value = savedName;
        document.getElementById('profileResult').textContent = 'Profile Loaded: ' + savedName;
    }
    renderGames();
    renderProfileLists();
    renderCommunityFeed();
    renderCommunityJoins();
});
