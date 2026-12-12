
/* ==================================================
   WID'S FASHION
   DATA PRODUK TOKO ONLINE
   ================================================== */


/* ==================================================
   1. DATA SELURUH PRODUK
   ================================================== */

const products = [

    {
        id: 1,
        name: "Kaos Oversize Premium",
        category: "pria",
        price: 89000,
        description: "Kaos oversize dengan bahan nyaman, desain modern, dan cocok untuk aktivitas sehari-hari.",
        image: "assets/images/baju-01.webp",
        badge: "Terlaris",
        sizes: ["S", "M", "L", "XL"],
        stock: {
            S: 10,
            M: 15,
            L: 12,
            XL: 8
        }
    },

    {
        id: 2,
        name: "Blouse Elegan",
        category: "wanita",
        price: 125000,
        description: "Blouse wanita dengan desain elegan yang memberikan kesan anggun dan modern.",
        image: "assets/images/Blouse Elegan.png",
        badge: "Terbaru",
        sizes: ["S", "M", "L", "XL"],
        stock: {
            S: 8,
            M: 12,
            L: 10,
            XL: 6
        }
    },

    {
        id: 3,
        name: "Celana Wide Leg",
        category: "wanita",
        price: 155000,
        description: "Celana wide leg dengan potongan modern yang nyaman dan mudah dipadukan.",
        image: "assets/images/celana-01.webp",
        badge: "Pilihan",
        sizes: ["S", "M", "L", "XL"],
        stock: {
            S: 6,
            M: 10,
            L: 10,
            XL: 7
        }
    },

    {
        id: 4,
        name: "Sepatu Casual Premium",
        category: "aksesoris",
        price: 225000,
        description: "Sepatu casual dengan desain minimalis yang nyaman digunakan untuk berbagai aktivitas.",
        image: "assets/images/sepatu-01.webp",
        badge: "Terlaris",
        sizes: ["39", "40", "41", "42", "43"],
        stock: {
            "39": 5,
            "40": 8,
            "41": 10,
            "42": 7,
            "43": 5
        }
    },

    {
        id: 5,
        name: "Jam Tangan Silver",
        category: "aksesoris",
        price: 199000,
        description: "Jam tangan dengan tampilan silver yang memberikan kesan modern dan eksklusif.",
        image: "assets/images/jam-01.webp",
        badge: "Eksklusif",
        sizes: ["All Size"],
        stock: {
            "All Size": 10
        }
    },

    {
        id: 6,
        name: "Topi Baseball Classic",
        category: "aksesoris",
        price: 75000,
        description: "Topi baseball dengan desain klasik untuk melengkapi gaya kasual sehari-hari.",
        image: "assets/images/topi-01.webp",
        badge: "Pilihan",
        sizes: ["All Size"],
        stock: {
            "All Size": 15
        }
    },

    {
        id: 7,
        name: "Hijab Premium",
        category: "wanita",
        price: 65000,
        description: "Hijab berbahan lembut dengan warna elegan dan nyaman digunakan sepanjang hari.",
        image: "assets/images/hijab-01.webp",
        badge: "Terbaru",
        sizes: ["All Size"],
        stock: {
            "All Size": 20
        }
    },

    {
        id: 8,
        name: "Sweater Soft Premium",
        category: "wanita",
        price: 165000,
        description: "Sweater dengan bahan lembut dan desain modern untuk tampilan hangat dan stylish.",
        image: "assets/images/sweater-01.webp",
        badge: "Terlaris",
        sizes: ["S", "M", "L", "XL"],
        stock: {
            S: 7,
            M: 10,
            L: 12,
            XL: 6
        }
    },

    {
        id: 9,
        name: "Polo Shirt",
        category: "pria",
        price: 110000,
        description: "Polo shirt dengan desain sederhana yang cocok untuk gaya kasual maupun semi-formal.",
        image: "assets/images/polo-shirt.jpg",
        badge: "Pilihan",
        sizes: ["S", "M", "L", "XL"],
        stock: {
            S: 9,
            M: 12,
            L: 10,
            XL: 8
        }
    },

    {
        id: 10,
        name: "Cardigan Soft Pink",
        category: "wanita",
        price: 145000,
        description: "Cardigan dengan warna pink lembut yang memberikan tampilan feminin dan elegan.",
        image: "assets/images/cardigan-soft-pink.jpg",
        badge: "Terbaru",
        sizes: ["S", "M", "L", "XL"],
        stock: {
            S: 10,
            M: 12,
            L: 8,
            XL: 5
        }
    }

];


/* ==================================================
   2. FUNGSI FORMAT HARGA RUPIAH
   ================================================== */

function formatRupiah(angka) {

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(angka);

}


/* ==================================================
   3. FUNGSI MENCARI PRODUK BERDASARKAN ID
   ================================================== */

function getProductById(id) {

    return products.find(function(product) {

        return product.id === Number(id);

    });

}


/* ==================================================
   4. FUNGSI FILTER BERDASARKAN KATEGORI
   ================================================== */

function getProductsByCategory(category) {

    if (category === "semua") {

        return products;

    }

    return products.filter(function(product) {

        return product.category === category;

    });

}


/* ==================================================
   5. FUNGSI PENCARIAN PRODUK
   ================================================== */

function searchProducts(keyword) {

    const searchKeyword = keyword.toLowerCase().trim();

    return products.filter(function(product) {

        return (
            product.name.toLowerCase().includes(searchKeyword) ||
            product.description.toLowerCase().includes(searchKeyword) ||
            product.category.toLowerCase().includes(searchKeyword)
        );

    });

}


/* ==================================================
   6. FUNGSI PENGURUTAN PRODUK
   ================================================== */

function sortProducts(productList, sortType) {

    const sortedProducts = [...productList];

    switch (sortType) {

        case "termurah":

            return sortedProducts.sort(function(a, b) {
                return a.price - b.price;
            });

        case "termahal":

            return sortedProducts.sort(function(a, b) {
                return b.price - a.price;
            });

        case "nama":

            return sortedProducts.sort(function(a, b) {
                return a.name.localeCompare(b.name, "id");
            });

        case "terbaru":

            return sortedProducts.sort(function(a, b) {
                return b.id - a.id;
            });

        default:

            return sortedProducts;

    }

}


/* ==================================================
   7. FUNGSI MEMERIKSA STOK PRODUK
   ================================================== */

function getProductStock(productId, selectedSize) {

    const product = getProductById(productId);

    if (!product || !product.stock[selectedSize]) {

        return 0;

    }

    return product.stock[selectedSize];

}


/* ==================================================
   8. FUNGSI MENGHITUNG JUMLAH PRODUK
   ================================================== */

function getTotalProducts() {

    return products.length;

}
