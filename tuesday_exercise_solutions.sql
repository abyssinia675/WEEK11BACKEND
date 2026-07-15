-- 1. List all products that cost more than $50 and still have stock,
--    ordered by price descending.
SELECT
  p.id,
  p.name,
  c.name AS category_name,
  p.price,
  p.stock_quantity
FROM products p
JOIN categories c ON c.id = p.category_id
WHERE p.price > 50
  AND p.stock_quantity > 0
ORDER BY p.price DESC;

-- 2. How many orders were placed in each status category?
SELECT
  o.status,
  COUNT(*)::int AS order_count
FROM orders o
GROUP BY o.status
ORDER BY order_count DESC, o.status ASC;

-- 3. What is the total quantity of items sold across all orders?
SELECT
  COALESCE(SUM(oi.quantity), 0)::int AS total_items_sold
FROM order_items oi;

-- 4. Which products have a stock quantity between 50 and 150?
SELECT
  p.id,
  p.name,
  c.name AS category_name,
  p.stock_quantity
FROM products p
JOIN categories c ON c.id = p.category_id
WHERE p.stock_quantity BETWEEN 50 AND 150
ORDER BY p.stock_quantity ASC, p.name ASC;

-- 5. What is the most expensive product in each category?
--    (Hint: GROUP BY with MAX)
SELECT
  c.id AS category_id,
  c.name AS category_name,
  MAX(p.price) AS most_expensive_price
FROM categories c
JOIN products p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.name ASC;

-- 6. Label every product as 'In Stock', 'Low Stock' (under 30),
--    or 'Out of Stock' (0) using a CASE statement.
SELECT
  p.id,
  p.name,
  c.name AS category_name,
  p.stock_quantity,
  CASE
    WHEN p.stock_quantity = 0 THEN 'Out of Stock'
    WHEN p.stock_quantity < 30 THEN 'Low Stock'
    ELSE 'In Stock'
  END AS stock_status
FROM products p
JOIN categories c ON c.id = p.category_id
ORDER BY p.id ASC;

-- 7. How many distinct customers have placed at least one order?
SELECT
  COUNT(DISTINCT o.customer_id)::int AS distinct_customers_with_orders
FROM orders o;
