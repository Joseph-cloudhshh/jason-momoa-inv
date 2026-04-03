const CACHE_NAME = 'momoa-investments-cache-v16'; // Force update for latest bug fixes and state management
const urlsToCache = [
    '/',
    '/index.html',
    '/script.js',
    '/login.html',
    '/login.js',
    '/dashboard.html',
    '/dashboard.js',
    '/donate.html',
    '/donate.js',
    '/investment-details.html',
    '/investment-details-page.css',
    '/donate-page.css',
    '/_variables.css',
    '/_base.css',
    '/_header.css',
    '/_hero.css',
    '/_sections.css',
    '/_cards.css',
    '/_notifications.css',
    '/_footer.css',
    '/_responsive.css',
    '/login-page.css',
    '/dashboard-page.css',
    '/admin.html',
    '/manifest.json',
    '/HD-wallpaper-see-2019-jason-momoa.jpg',
    '/Jason_Momoa_Wallpaper_1714626423.jpg', 
    '/ROADTOPALOMA-superJumbo-v2.jpg',
    '/WhatsApp Image 2025-07-11 at 10.48.24_ea96b7a9.jpg', 
    '/Mananalu_AATLKWaterBottle_Feature.jpg',
    '/IMG_4136.jpeg', // Kona Brewing Co.
    '/rockrose_cedar_logo.png', // Renamed and confirmed as real-looking
    '/pride_of_gypsies_real_logo.png', // New real-looking logo
    '/grey_door_ltd_real_logo.png', // New real-looking logo
    '/hala_kahiki_films_real_logo.png', // New real-looking logo
    '/mamoa_aquatics_real_logo.png', // New real-looking logo
    '/mana_motive_gear_real_logo.png', // New real-looking logo
    '/64bb0ed72f49ba0317b5ee590b0197a2dbf6d0469b28ffeeb74f8962a7f8f53e.jpg', // On the Roam
    '/IMG_4135 (1).jpeg', // Meili Vodka
    '/Screenshot 2025-09-07 171652 (1).png', // Humble Deodorant
    '/pwa_icon.png',
    // JavaScript modules
    '/js/theme-switcher.js',
    '/js/notifications.js', 
    '/js/data-store.js', 
    '/js/companies-data.js', 
    '/js/ui-render.js', 
    '/comments.js', 
    '/js/comments/comments-dom-elements.js', 
    '/js/comments/comments-ui-renderer.js', 
    '/js/comments/comments-realtime.js', 
    '/js/comments/comments-uploader.js', 
    '/js/comments/comments-api.js', 
    '/js/comments/comments-poster.js',
    // New components
    '/js/components/hero-slideshow.js',
    '/js/components/investment-cards.js',
    '/js/components/faq-accordion.js',
    '/js/components/team-carousel.js',
    // External fonts
    'https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&family=Roboto:wght@300;400;700&display=swap'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
            .then(() => self.skipWaiting()) // Activates the new service worker immediately
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Cache hit - return response
                if (response) {
                    return response;
                }
                return fetch(event.request).then(
                    (response) => {
                        // Check if we received a valid response
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }

                        // IMPORTANT: Clone the response. A response is a stream
                        // and can only be consumed once. We need the original
                        // response to return to the browser and a cloned one
                        // for the cache.
                        const responseToCache = response.clone();

                        caches.open(CACHE_NAME)
                            .then((cache) => {
                                cache.put(event.request, responseToCache);
                            });

                        return response;
                    }
                );
            })
    );
});

self.addEventListener('activate', (event) => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => self.clients.claim()) // Takes control of any currently open clients
    );
});