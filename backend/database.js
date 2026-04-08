import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

const MOCK_PRODUCTS = [
  {
    name: 'COCODRIP Heavyweight Hoodie',
    category: 'Outerwear',
    price: 120.00,
    image: '/assets/product_hoodie_1775641264816.png'
  },
  {
    name: 'Nexus Chunky Sneakers',
    category: 'Footwear',
    price: 250.00,
    image: '/assets/product_sneakers_1775641279657.png'
  },
  {
    name: 'Void Cargo Pants',
    category: 'Bottoms',
    price: 145.00,
    image: '/assets/product_hoodie_1775641264816.png'
  },
  {
    name: 'COCODRIP Core Tee',
    category: 'Tops',
    price: 55.00,
    image: '/assets/product_sneakers_1775641279657.png'
  }
];

export async function openDb() {
  return open({
    filename: './database.sqlite',
    driver: sqlite3.Database
  });
}

export async function setupDb() {
  const db = await openDb();
  
  await db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price REAL NOT NULL,
      image TEXT NOT NULL
    );
  `);
  
  await db.exec(`
    CREATE TABLE IF NOT EXISTS subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      joined_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed data if products table is empty
  const count = await db.get('SELECT COUNT(*) as count FROM products');
  if (count.count === 0) {
    console.log('Seeding database with mock products...');
    const stmt = await db.prepare('INSERT INTO products (name, category, price, image) VALUES (?, ?, ?, ?)');
    for (const product of MOCK_PRODUCTS) {
      await stmt.run(product.name, product.category, product.price, product.image);
    }
    await stmt.finalize();
  }

  return db;
}
