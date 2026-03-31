require("dotenv").config();
const { Client } = require("pg");

const SQL = `
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE products (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE
);

INSERT INTO categories (name, description) VALUES
    ('Watches', 'Watches for any budget'),
    ('Cars', 'Used cars for sale'),
    ('Beer', 'Beer, because why not?');

INSERT INTO products (name, description, price, quantity, category_id) VALUES
    ('Rolex', 'Fancy watch for fancy people', 15000, 3, 1),
    ('Richard Mille', 'Another fancy watch for fancy people who want to be different', 20000, 5, 1),
    ('Guess', 'Not as fancy watch for people who just want to tell the time', 30, 50, 1),

    ('Elantra', 'Motor might fail', 4000, 2, 2),
    ('Cruze', 'Everything will break', 2000, 1, 2),
    ('Cobalt', 'Beast of a car', 1000, 3, 2),

    ('Miller Lite', 'Great choice', 35, 96, 3),
    ('Coors Light', 'Good choice', 35, 48, 3),
    ('Busch Ice', 'Goodluck', 35, 24, 3);
`;

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  await client.connect();
  console.log("Connected. Populating database...");

  await client.query(SQL);

  console.log("Database populated!");
  await client.end();
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
