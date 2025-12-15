CREATE TABLE IF NOT EXISTS customer_profiles (
    customer_id SERIAL PRIMARY KEY,
    full_name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    signup_date DATE
);

INSERT INTO customer_profiles (full_name, email, signup_date) VALUES 
('Alice Johnson', 'alice@example.com', '2023-01-15'),
('Bob Smith', 'bob@example.com', '2023-02-20'),
('Charlie Brown', 'charlie@example.com', '2023-03-10')
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS product_sales (
    sale_id SERIAL PRIMARY KEY,
    product_name VARCHAR(100),
    amount DECIMAL(10,2),
    sale_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    customer_id INT
);

INSERT INTO product_sales (product_name, amount, customer_id) VALUES
('Laptop', 1200.00, 1),
('Mouse', 25.50, 1),
('Keyboard', 45.00, 2),
('Monitor', 300.00, 3);
