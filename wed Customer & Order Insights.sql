Exercise: Customer & Order Insights
Using the same concepts (WHERE, ORDER BY, LIMIT, DISTINCT, aggregate functions, GROUP BY, HAVING, and CASE) answer these business questions. 


-- 1. List all orders placed in 2025, ordered by order_date descending

-- 2. What is the total revenue across all order items?
--    (Hint: unit_price * quantity for each item, then sum)

-- 3. Which single order item had the highest total value?
--    (unit_price * quantity — show order_id, product_id, and the total)

-- 4. How many items were ordered in each order?
--    Show order_id and total quantity, ordered by total quantity descending

-- 5. What is the average unit price of items sold across all orders?
--    Round to 2 decimal places

-- 6. How many orders does each customer_id have?
--    Only show customers who have placed more than 1 order

-- 7. Label each order as 'High Value' if the total items in that order
--    exceed 3 quantity, or 'Standard' if not.
--    Show order_id and the label
--    (Hint: GROUP BY order_id and use HAVING or CASE with SUM)
Work on this until 9:05PM