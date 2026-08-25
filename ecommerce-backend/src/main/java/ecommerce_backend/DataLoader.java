package ecommerce_backend;

import ecommerce_backend.entity.Product;
import ecommerce_backend.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final ProductRepository productRepository;

    public DataLoader(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) {

        if (productRepository.count() > 0) {
            System.out.println("Products already exist. Skipping DataLoader.");
            return;
        }

        addProduct(
                "Sony WH-1000XM6 Headphones",
                "Premium wireless noise cancelling headphones with immersive sound.",
                29999,
                50,
                "/images/sony-wh-1000xm6.jpg",
                "Audio"
        );

        addProduct(
                "JBL Charge Speaker",
                "Powerful portable Bluetooth speaker with deep bass.",
                14999,
                50,
                "/images/jbl-charge-speaker.jpg",
                "Audio"
        );

        addProduct(
                "Bose QuietComfort Ultra",
                "Premium earbuds and headphones with excellent noise cancellation.",
                18999,
                50,
                "/images/bose-quietcomfort-ultra.jpg",
                "Audio"
        );

        addProduct(
                "Apple AirPods Pro",
                "Wireless earbuds with adaptive audio and premium sound.",
                24999,
                50,
                "/images/apple-airpods-pro.jpg",
                "Audio"
        );

        addProduct(
                "Sonos Soundbar",
                "Premium soundbar delivering immersive home audio.",
                32999,
                50,
                "/images/sonos-soundbar.jpg",
                "Audio"
        );

        addProduct(
                "Audio-Technica Studio Headphones",
                "Professional studio headphones for detailed audio.",
                15999,
                50,
                "/images/audio-technica-studio-headphones.jpg",
                "Audio"
        );

        addProduct(
                "Samsung Galaxy Buds",
                "Compact wireless earbuds with balanced sound.",
                11999,
                50,
                "/images/samsung-galaxy-buds.jpg",
                "Audio"
        );

        addProduct(
                "Premium Headphones",
                "Premium headphones designed for everyday listening.",
                8999,
                50,
                "/images/headphones.jpg",
                "Audio"
        );

        addProduct(
                "Blue Yeti Microphone",
                "High-quality microphone for streaming, recording and calls.",
                12999,
                50,
                "/images/blue-yeti-microphone.jpg",
                "Audio"
        );

        addProduct(
                "Sony Alpha Audio System",
                "Premium Sony product designed for creators and enthusiasts.",
                19999,
                50,
                "/images/sony-alpha-a7-v.jpg",
                "Audio"
        );

        addProduct(
                "Apple Watch Series 10",
                "Premium smartwatch with advanced health and fitness features.",
                46999,
                50,
                "/images/Premium Smart Watch.jpg",
                "Smart Watch"
        );

        addProduct(
                "Samsung Galaxy Watch 7",
                "Elegant smartwatch with fitness tracking and smart features.",
                32999,
                50,
                "/images/Fitness Smart Watch.jpg",
                "Smart Watch"
        );

        addProduct(
                "Classic Stainless Steel Watch",
                "Elegant stainless steel timepiece with a premium finish.",
                8999,
                50,
                "/images/watches.jpg",
                "Smart Watch"
        );

        addProduct(
                "Casio Edifice Watch",
                "Sporty premium watch with a sophisticated metal design.",
                11999,
                50,
                "/images/Minimal Black Watch.jpg",
                "Smart Watch"
        );

        addProduct(
                "Fossil Gen 6 Watch",
                "Stylish smartwatch combining classic design with technology.",
                24999,
                50,
                "/images/Premium Smart Watch.jpg",
                "Smart Watch"
        );

        addProduct(
                "Nike Air Max",
                "Comfortable lifestyle sneakers with responsive cushioning.",
                13999,
                50,
                "/images/nike-air-max.jpg",
                "Footwear"
        );

        addProduct(
                "Adidas Ultraboost",
                "Premium running shoes designed for comfort and performance.",
                15999,
                50,
                "/images/adidas-ultraboost.jpg",
                "Footwear"
        );

        addProduct(
                "Puma Running Shoes",
                "Modern running shoes with a sporty and comfortable design.",
                8999,
                50,
                "/images/puma-running-shoes.jpg",
                "Footwear"
        );

        addProduct(
                "New Balance 990",
                "Classic premium sneakers with timeless styling.",
                10999,
                50,
                "/images/new-balance-990.jpg",
                "Footwear"
        );

        addProduct(
                "Timberland Boots",
                "Durable premium boots designed for everyday adventures.",
                18999,
                50,
                "/images/timberland-boots.jpg",
                "Footwear"
        );

        addProduct(
                "Converse Chuck Taylor",
                "Iconic canvas sneakers with a timeless design.",
                7499,
                50,
                "/images/converse-chuck-taylor.jpg",
                "Footwear"
        );

        addProduct(
                "Leather Formal Shoes",
                "Elegant leather shoes designed for formal occasions.",
                9999,
                50,
                "/images/leather-formal-shoes.jpg",
                "Footwear"
        );

        addProduct(
                "Classic Shoes",
                "Classic footwear suitable for everyday styling.",
                6999,
                50,
                "/images/shoes.jpg",
                "Footwear"
        );

        addProduct(
                "Crocs Classic Clog",
                "Comfortable casual footwear for everyday use.",
                4999,
                50,
                "/images/crocs-classic-clog.jpg",
                "Footwear"
        );

        addProduct(
                "Samsonite Travel Suitcase",
                "Premium travel luggage with spacious storage.",
                8999,
                50,
                "/images/samsonite-travel-suitcase.jpg",
                "Bags"
        );

        addProduct(
                "Gym Backpack",
                "Functional backpack designed for gym and everyday travel.",
                3999,
                50,
                "/images/gym-backpack.jpg",
                "Bags"
        );

        addProduct(
                "Herschel Backpack",
                "Stylish everyday backpack with practical storage.",
                5999,
                50,
                "/images/herschel-backpack.jpg",
                "Bags"
        );

        addProduct(
                "Leather Messenger Bag",
                "Elegant leather messenger bag for work and travel.",
                7999,
                50,
                "/images/leather-messenger-bag.jpg",
                "Bags"
        );

        addProduct(
                "Laptop Sleeve",
                "Slim protective sleeve for laptops and notebooks.",
                2499,
                50,
                "/images/laptop-sleeve.jpg",
                "Bags"
        );

        addProduct(
                "Travel Organizer",
                "Compact organizer for travel essentials.",
                1599,
                50,
                "/images/travel-organizer.jpg",
                "Bags"
        );

        addProduct(
                "Premium Black T-Shirt",
                "Premium cotton T-shirt with a clean minimalist design.",
                1499,
                50,
                "/images/premium-black-t-shirt.jpg",
                "Fashion"
        );

        addProduct(
                "Oversized Hoodie",
                "Comfortable oversized hoodie with a modern silhouette.",
                2499,
                50,
                "/images/oversized-hoodie.jpg",
                "Fashion"
        );

        addProduct(
                "Denim Jacket",
                "Timeless denim jacket for casual everyday styling.",
                3999,
                50,
                "/images/denim-jacket.jpg",
                "Fashion"
        );

        addProduct(
                "Linen Shirt",
                "Lightweight linen shirt for a sophisticated casual look.",
                2299,
                50,
                "/images/linen-shirt.jpg",
                "Fashion"
        );

        addProduct(
                "Formal Shirt",
                "Elegant formal shirt designed for professional occasions.",
                2499,
                50,
                "/images/formal-shirt.jpg",
                "Fashion"
        );

        addProduct(
                "Slim Fit Jeans",
                "Modern slim-fit jeans suitable for everyday styling.",
                2999,
                50,
                "/images/slim-fit-jeans.jpg",
                "Fashion"
        );

        addProduct(
                "Polo Shirt",
                "Premium polo shirt with a clean classic appearance.",
                1999,
                50,
                "/images/polo-shirt.jpg",
                "Fashion"
        );

        addProduct(
                "Chino Pants",
                "Modern chinos suitable for casual and formal wear.",
                2999,
                50,
                "/images/chino-pants.jpg",
                "Fashion"
        );

        addProduct(
                "Leather Jacket",
                "Premium leather jacket with a refined stylish finish.",
                8999,
                50,
                "/images/leather-jacket.jpg",
                "Fashion"
        );

        addProduct(
                "Cotton Kurta",
                "Comfortable cotton kurta with a traditional modern look.",
                1999,
                50,
                "/images/cotton-kurta.jpg",
                "Fashion"
        );

        addProduct(
                "PlayStation 5 Pro",
                "Next-generation gaming console with powerful performance.",
                69999,
                50,
                "/images/playstation-5-pro.jpg",
                "Gaming"
        );

        addProduct(
                "Xbox Series X",
                "Powerful gaming console designed for high-performance gaming.",
                52999,
                50,
                "/images/xbox-series-x.jpg",
                "Gaming"
        );

        addProduct(
                "Razer Gaming Mouse",
                "High precision gaming mouse with responsive tracking.",
                5999,
                50,
                "/images/razer-gaming-mouse.jpg",
                "Gaming"
        );

        addProduct(
                "Gaming RGB Keyboard",
                "Mechanical gaming keyboard built for competitive gaming.",
                8999,
                50,
                "/images/keychron-mechanical-keyboard.jpg",
                "Gaming"
        );

        addProduct(
                "Logitech Gaming Wheel",
                "Immersive racing wheel for realistic driving experiences.",
                17999,
                50,
                "/images/logitech-gaming-wheel.jpg",
                "Gaming"
        );

        addProduct(
                "Secretlab Gaming Chair",
                "Premium ergonomic gaming chair with excellent comfort.",
                19999,
                50,
                "/images/secretlab-gaming-chair.jpg",
                "Gaming"
        );

        addProduct(
                "Meta Quest VR Headset",
                "Immersive virtual reality headset for next-generation gaming.",
                45999,
                50,
                "/images/meta-quest-vr-headset.jpg",
                "Gaming"
        );

        addProduct(
                "Nintendo Switch 2",
                "Portable gaming console for gaming anywhere.",
                49999,
                50,
                "/images/nintendo-switch-2.jpg",
                "Gaming"
        );

        addProduct(
                "Leather Wallet",
                "Elegant leather wallet with multiple card compartments.",
                1999,
                50,
                "/images/leather-wallet.jpg",
                "Accessories"
        );

        addProduct(
                "Classic Leather Belt",
                "Premium leather belt with a refined metal buckle.",
                1799,
                50,
                "/images/classic-leather-belt.jpg",
                "Accessories"
        );

        addProduct(
                "Universal Travel Adapter",
                "Universal adapter designed for convenient international travel.",
                1999,
                50,
                "/images/universal-travel-adapter.jpg",
                "Accessories"
        );

        addProduct(
                "Wireless Car Charger",
                "Convenient wireless charging solution for your car.",
                2499,
                50,
                "/images/wireless-car-charger.jpg",
                "Accessories"
        );

        addProduct(
                "Metal Key Organizer",
                "Compact organizer with a clean minimalist design.",
                1299,
                50,
                "/images/desk-organizer.jpg",
                "Accessories"
        );

        addProduct(
                "Stainless Steel Water Bottle",
                "Insulated stainless steel bottle for everyday hydration.",
                1499,
                50,
                "/images/stainless-steel-water-bottle.jpg",
                "Accessories"
        );

        addProduct(
                "iPhone 17 Pro Max",
                "Premium smartphone with powerful performance and camera system.",
                149999,
                50,
                "/images/iphone-17-pro-max.jpg",
                "Electronics"
        );

        addProduct(
                "Samsung Galaxy S26 Ultra",
                "Flagship smartphone with advanced performance and cameras.",
                129999,
                50,
                "/images/samsung-galaxy-s26-ultra.jpg",
                "Electronics"
        );

        addProduct(
                "Google Pixel 10 Pro",
                "Advanced smartphone with intelligent features and photography.",
                69999,
                50,
                "/images/google-pixel-10-pro.jpg",
                "Electronics"
        );

        addProduct(
                "OnePlus 14",
                "High-performance smartphone with premium design.",
                69999,
                50,
                "/images/oneplus-14.jpg",
                "Electronics"
        );

        addProduct(
                "Nothing Phone 4",
                "Modern smartphone with distinctive premium design.",
                49999,
                50,
                "/images/nothing-phone-4.jpg",
                "Electronics"
        );

        addProduct(
                "Xiaomi 16 Ultra",
                "Premium smartphone focused on performance and photography.",
                79999,
                50,
                "/images/xiaomi-16-ultra.jpg",
                "Electronics"
        );

        addProduct(
                "iPad Pro M5",
                "Premium tablet with powerful performance and stunning display.",
                99999,
                50,
                "/images/ipad-pro-m5.jpg",
                "Electronics"
        );

        addProduct(
                "OnePlus Pad 3",
                "Large premium tablet designed for productivity and entertainment.",
                59999,
                50,
                "/images/oneplus-pad-3.jpg",
                "Electronics"
        );

        addProduct(
                "Samsung Galaxy Tab S11",
                "Premium Android tablet with a high-resolution display.",
                69999,
                50,
                "/images/samsung-galaxy-tab-s11.jpg",
                "Electronics"
        );

        addProduct(
                "Sony 4K Television",
                "Premium Sony electronics product.",
                79999,
                50,
                "/images/sony-alpha-a7-v.jpg",
                "Electronics"
        );

        addProduct(
                "Canon EOS R6",
                "Professional mirrorless camera for high-quality photography.",
                149999,
                50,
                "/images/canon-eos-r6.jpg",
                "Electronics"
        );

        addProduct(
                "Nikon Z6 III",
                "Professional camera designed for photography and video.",
                179999,
                50,
                "/images/nikon-z6-iii.jpg",
                "Electronics"
        );

        addProduct(
                "DJI Mini Drone",
                "Compact camera drone designed for aerial photography.",
                69999,
                50,
                "/images/dji-mini-drone.jpg",
                "Electronics"
        );

        addProduct(
                "Fujifilm X-T5",
                "Premium mirrorless camera for photography enthusiasts.",
                149999,
                50,
                "/images/fujifilm-x-t5.jpg",
                "Electronics"
        );

        addProduct(
                "GoPro Hero",
                "Rugged action camera for travel and outdoor adventures.",
                39999,
                50,
                "/images/gopro-hero.jpg",
                "Electronics"
        );

        addProduct(
                "Instax Mini Camera",
                "Instant camera designed for fun and creative photography.",
                9999,
                50,
                "/images/instax-mini-camera.jpg",
                "Electronics"
        );

        addProduct(
                "Aroma Diffuser",
                "Elegant aroma diffuser designed for a relaxing atmosphere.",
                2499,
                50,
                "/images/aroma-diffuser.jpg",
                "Lifestyle"
        );

        addProduct(
                "Electric Fan",
                "Compact electric fan for home and office.",
                1599,
                50,
                "/images/electric-fan.jpg",
                "Lifestyle"
        );

        addProduct(
                "Electric Kettle",
                "Modern electric kettle for quick and convenient heating.",
                1999,
                50,
                "/images/electric-kettle.jpg",
                "Lifestyle"
        );

        addProduct(
                "Philips Air Fryer",
                "Modern air fryer for healthier and convenient cooking.",
                8999,
                50,
                "/images/philips-air-fryer.jpg",
                "Lifestyle"
        );

        addProduct(
                "Philips Air Purifier",
                "Premium air purifier designed for cleaner indoor air.",
                12999,
                50,
                "/images/philips-air-purifier.jpg",
                "Lifestyle"
        );

        addProduct(
                "Microwave Oven",
                "Modern microwave oven for convenient cooking.",
                9999,
                50,
                "/images/microwave-oven.jpg",
                "Lifestyle"
        );

        addProduct(
                "Rice Cooker",
                "Convenient rice cooker for everyday kitchen use.",
                2999,
                50,
                "/images/rice-cooker.jpg",
                "Lifestyle"
        );

        addProduct(
                "Sandwich Maker",
                "Compact sandwich maker for quick meals.",
                1999,
                50,
                "/images/sandwich-maker.jpg",
                "Lifestyle"
        );

        addProduct(
                "Toaster",
                "Modern toaster for quick and convenient breakfasts.",
                2499,
                50,
                "/images/toaster.jpg",
                "Lifestyle"
        );

        addProduct(
                "Bosch Mixer Grinder",
                "Powerful mixer grinder for everyday kitchen tasks.",
                4999,
                50,
                "/images/bosch-mixer-grinder.jpg",
                "Lifestyle"
        );

        addProduct(
                "Xiaomi Robot Vacuum",
                "Smart robotic vacuum cleaner for automated home cleaning.",
                29999,
                50,
                "/images/xiaomi-robot-vacuum.jpg",
                "Lifestyle"
        );

        addProduct(
                "Dyson Cordless Vacuum",
                "Premium cordless vacuum cleaner with powerful suction.",
                39999,
                50,
                "/images/dyson-cordless-vacuum.jpg",
                "Lifestyle"
        );

        addProduct(
                "Massage Gun",
                "Portable massage device designed for muscle recovery.",
                4999,
                50,
                "/images/massage-gun.jpg",
                "Lifestyle"
        );

        addProduct(
                "Resistance Bands",
                "Workout resistance bands for home fitness.",
                1499,
                50,
                "/images/resistance-bands.jpg",
                "Lifestyle"
        );

        addProduct(
                "Yoga Mat",
                "Premium non-slip yoga mat for comfortable workouts.",
                1999,
                50,
                "/images/yoga-mat.jpg",
                "Lifestyle"
        );

        addProduct(
                "MacBook Pro M5",
                "Powerful premium laptop designed for professionals.",
                149999,
                50,
                "/images/macbook-pro-m5.jpg",
                "Computer"
        );

        addProduct(
                "Dell XPS 15",
                "Premium performance laptop with a stunning display.",
                119999,
                50,
                "/images/dell-xps-15.jpg",
                "Computer"
        );

        addProduct(
                "Lenovo ThinkPad X1 Carbon",
                "Professional business laptop with a premium lightweight design.",
                129999,
                50,
                "/images/lenovo-thinkpad-x1-carbon.jpg",
                "Computer"
        );

        addProduct(
                "Acer Predator Helios",
                "High-performance gaming laptop built for demanding workloads.",
                139999,
                50,
                "/images/acer-predator-helios.jpg",
                "Computer"
        );

        addProduct(
                "ASUS ROG Zephyrus G16",
                "Premium gaming laptop with powerful hardware.",
                159999,
                50,
                "/images/asus-rog-zephyrus-g16.jpg",
                "Computer"
        );

        addProduct(
                "LG UltraGear Monitor",
                "High-performance gaming monitor with immersive visuals.",
                29999,
                50,
                "/images/lg-ultragear-monitor.jpg",
                "Computer"
        );

        addProduct(
                "Samsung Odyssey Monitor",
                "Premium gaming monitor with an immersive display.",
                39999,
                50,
                "/images/samsung-odyssey-monitor.jpg",
                "Computer"
        );

        addProduct(
                "Logitech MX Master Mouse",
                "Professional wireless mouse designed for productivity.",
                8999,
                50,
                "/images/logitech-mx-master-mouse.jpg",
                "Computer"
        );

        addProduct(
                "Keychron Mechanical Keyboard",
                "Premium mechanical keyboard with responsive switches.",
                6999,
                50,
                "/images/keychron-mechanical-keyboard.jpg",
                "Computer"
        );

        addProduct(
                "Elgato Stream Deck",
                "Customizable control deck for streaming and productivity.",
                14999,
                50,
                "/images/elgato-stream-deck.jpg",
                "Computer"
        );

        addProduct(
                "Blue Yeti Microphone",
                "High-quality USB microphone for streaming and recording.",
                12999,
                50,
                "/images/blue-yeti-microphone.jpg",
                "Computer"
        );

        addProduct(
                "HP Spectre x360",
                "Premium convertible laptop with elegant design.",
                139999,
                50,
                "/images/hp-spectre-x360.jpg",
                "Computer"
        );

        addProduct(
                "ASUS ROG Laptop",
                "High-performance laptop designed for gaming and productivity.",
                149999,
                50,
                "/images/asus-rog-zephyrus-g16.jpg",
                "Computer"
        );

        addProduct(
                "Premium Laptop Stand",
                "Premium laptop accessory for an organized workspace.",
                2499,
                50,
                "/images/laptop-sleeve.jpg",
                "Computer"
        );

        addProduct(
                "Premium Smart Home Camera",
                "Smart security camera for modern home protection.",
                5999,
                50,
                "/images/security-camera.jpg",
                "Electronics"
        );

        System.out.println("=================================");
        System.out.println("JARVIS PRODUCTS LOADED");
        System.out.println("=================================");
    }

    private void addProduct(
            String name,
            String description,
            double price,
            int stock,
            String imageUrl,
            String category
    ) {

        Product product = new Product();

        product.setName(name);
        product.setDescription(description);
        product.setPrice(price);
        product.setStock(stock);
        product.setImageUrl(imageUrl);
        product.setCategory(category);

        productRepository.save(product);
    }
}