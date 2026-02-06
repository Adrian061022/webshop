<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $elektronika = Category::where('name', 'Elektronika')->first();
        $ruhazat = Category::where('name', 'Ruházat')->first();
        $elelmiszer = Category::where('name', 'Élelmiszer')->first();
        $konyv = Category::where('name', 'Könyv')->first();
        $sport = Category::where('name', 'Sport')->first();
        $otthon = Category::where('name', 'Otthon')->first();

        $products = [
            // Elektronika
            [
                'name' => 'Samsung Galaxy S23',
                'description' => 'Okostelefon 128GB tárhellyel, 6.1" Dynamic AMOLED kijelző, Snapdragon 8 Gen 2 processzor',
                'price' => 299990,
                'stock' => 15,
                'category_id' => $elektronika?->id,
                'image_url' => 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop',
            ],
            [
                'name' => 'Apple iPhone 15',
                'description' => 'Apple legújabb okostelefonja, A16 Bionic chip, Dynamic Island, 48MP kamera',
                'price' => 449990,
                'stock' => 8,
                'category_id' => $elektronika?->id,
                'image_url' => 'https://images.unsplash.com/photo-1592286927505-c80e3c0e4321?w=500&h=500&fit=crop',
            ],
            [
                'name' => 'Laptop HP Pavilion',
                'description' => '15.6" Full HD, Intel i5 12. gen, 8GB RAM, 512GB SSD, Windows 11',
                'price' => 259990,
                'stock' => 5,
                'category_id' => $elektronika?->id,
                'image_url' => 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop',
            ],
            [
                'name' => 'Vezeték nélküli egér',
                'description' => 'Ergonomikus kialakítás, 2.4GHz vezeték nélküli kapcsolat, csendes kattintás',
                'price' => 5990,
                'stock' => 25,
                'category_id' => $elektronika?->id,
                'image_url' => 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop',
            ],
            [
                'name' => 'Vezeték nélküli fejhallgató',
                'description' => 'Bluetooth 5.0, zajszűrés, 30 órás üzemidő',
                'price' => 24990,
                'stock' => 18,
                'category_id' => $elektronika?->id,
                'image_url' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
            ],
            [
                'name' => 'Smart Watch',
                'description' => 'Fitness tracker, pulzusmérő, vízálló, GPS',
                'price' => 34990,
                'stock' => 12,
                'category_id' => $elektronika?->id,
                'image_url' => 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
            ],
            
            // Ruházat
            [
                'name' => 'Férfi póló',
                'description' => '100% pamut, különböző színekben, kényelmes szabás',
                'price' => 4990,
                'stock' => 50,
                'category_id' => $ruhazat?->id,
                'image_url' => 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
            ],
            [
                'name' => 'Női farmer',
                'description' => 'Slim fit, stretch anyag, magas derekú, kék szín',
                'price' => 12990,
                'stock' => 30,
                'category_id' => $ruhazat?->id,
                'image_url' => 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop',
            ],
            [
                'name' => 'Pulóver',
                'description' => 'Meleg, puha anyag, téli viselet, unisex',
                'price' => 8990,
                'stock' => 35,
                'category_id' => $ruhazat?->id,
                'image_url' => 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=500&h=500&fit=crop',
            ],
            [
                'name' => 'Sportcipő',
                'description' => 'Könnyű, lélegző anyag, futáshoz és edzéshez',
                'price' => 19990,
                'stock' => 22,
                'category_id' => $ruhazat?->id,
                'image_url' => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
            ],
            
            // Élelmiszer
            [
                'name' => 'Kávé 1kg',
                'description' => 'Arabica kávébab, frissen pörkölve, intenzív aromájú',
                'price' => 3500,
                'stock' => 100,
                'category_id' => $elelmiszer?->id,
                'image_url' => 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&h=500&fit=crop',
            ],
            [
                'name' => 'Méz 500g',
                'description' => 'Magyar akácméz, tiszta, természetes, prémium minőség',
                'price' => 2800,
                'stock' => 40,
                'category_id' => $elelmiszer?->id,
                'image_url' => 'https://images.unsplash.com/photo-1587049352846-4a222e784acc?w=500&h=500&fit=crop',
            ],
            [
                'name' => 'Bio tea válogatás',
                'description' => '20 filter, válogatott gyümölcsös és gyógynövény teák',
                'price' => 1890,
                'stock' => 60,
                'category_id' => $elelmiszer?->id,
                'image_url' => 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&h=500&fit=crop',
            ],
            
            // Könyv
            [
                'name' => 'Harry Potter és a bölcsek köve',
                'description' => 'J.K. Rowling klasszikus regénye, keménytáblás',
                'price' => 4990,
                'stock' => 28,
                'category_id' => $konyv?->id,
                'image_url' => 'https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=500&h=500&fit=crop',
            ],
            [
                'name' => 'Clean Code',
                'description' => 'Robert C. Martin: Tiszta kód kézikönyv programozóknak',
                'price' => 7990,
                'stock' => 15,
                'category_id' => $konyv?->id,
                'image_url' => 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&h=500&fit=crop',
            ],
            
            // Sport
            [
                'name' => 'Jóga matrac',
                'description' => 'Vastag, csúszásmentes, hordozható táskával',
                'price' => 6990,
                'stock' => 20,
                'category_id' => $sport?->id,
                'image_url' => 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop',
            ],
            [
                'name' => 'Súlyzó szett',
                'description' => '2x5kg állítható súlyzó, otthoni edzéshez',
                'price' => 14990,
                'stock' => 10,
                'category_id' => $sport?->id,
                'image_url' => 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&h=500&fit=crop',
            ],
            
            // Otthon
            [
                'name' => 'Aromaterápiás diffúzor',
                'description' => 'LED világítással, 300ml tartály, csendes működés',
                'price' => 8990,
                'stock' => 25,
                'category_id' => $otthon?->id,
                'image_url' => 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&h=500&fit=crop',
            ],
            [
                'name' => 'Dekor párna',
                'description' => 'Puha, mosható huzat, modern minta, 45x45cm',
                'price' => 3990,
                'stock' => 45,
                'category_id' => $otthon?->id,
                'image_url' => 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&h=500&fit=crop',
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
