const allProducts = [];
const brands = ["Nike", "Adidas", "Puma", "NB"];
const types = ["Sport", "Classic", "New", "Sale"];

// 40 тауар жасау (көп болуы үшін)
for (let i = 1; i <= 40; i++) {
    const brand = brands[i % 4];
    allProducts.push({
        id: i,
        brand: brand,
        type: types[i % 4],
        name: `${brand} Pro-${i}`,
        price: 38000 + (i * 1000),
        image: `https://images.unsplash.com/photo-${1542291026 + (i * 1000)}-7eec264c27ff?auto=format&fit=crop&q=80&w=600`
    });
}

let displayedCount = 8; // Бастапқыда 8 тауар
let currentData = [...allProducts];

function render() {
    const grid = document.getElementById('productGrid');
    const toShow = currentData.slice(0, displayedCount);
    
    grid.innerHTML = toShow.map(s => `
        <div class="card-animate group bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[40px] p-6">
            <div class="h-56 bg-zinc-50 dark:bg-zinc-800/50 rounded-[30px] flex items-center justify-center overflow-hidden mb-6 relative">
                <img src="${s.image}" class="w-full h-full object-contain p-6 group-hover:scale-110 group-hover:-rotate-6 transition duration-700">
                <span class="absolute top-4 left-4 text-[8px] font-black uppercase bg-white dark:bg-zinc-950 px-3 py-1 rounded-full">${s.type}</span>
            </div>
            <div class="px-2">
                <div class="flex justify-between items-center mb-1">
                    <span class="text-[10px] font-bold text-zinc-400 uppercase">${s.brand}</span>
                    <span class="font-extrabold text-brand">${s.price.toLocaleString()} ₸</span>
                </div>
                <h3 class="text-xl font-black uppercase italic mb-6 leading-none">${s.name}</h3>
                <button onclick="addToCart(${s.id})" class="btn-animate w-full py-4 bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 rounded-2xl font-black uppercase text-[10px] tracking-widest">
                    Sebetke qosý
                </button>
            </div>
        </div>
    `).join('');

    // Егер тауар бітсе, батырманы жасыру
    const btn = document.getElementById('loadMoreBtn');
    if (displayedCount >= currentData.length) {
        btn.classList.add('hidden');
    } else {
        btn.classList.remove('hidden');
    }
}

// "Тағы жүктеу" функциясы
window.loadMore = () => {
    displayedCount += 8;
    render();
};

// Фильтрлер
window.filterBrand = (b) => {
    currentData = b === 'all' ? allProducts : allProducts.filter(s => s.brand === b);
    displayedCount = 8;
    render();
    document.getElementById('shop').scrollIntoView();
};

window.filterType = (t) => {
    currentData = allProducts.filter(s => s.type === t);
    displayedCount = 8;
    render();
};

window.openAuth = () => document.getElementById('authModal').classList.remove('hidden');
window.closeAuth = () => document.getElementById('authModal').classList.add('hidden');
window.goHome = () => { window.scrollTo({top:0, behavior:'smooth'}); currentData = [...allProducts]; displayedCount = 8; render(); };

// Бастау
render();