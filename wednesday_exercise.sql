Exercise: Product & Order Analytics
Using only what we've covered so far (WHERE, ORDER BY, LIMIT, DISTINCT, aggregate functions, GROUP BY, HAVING, and CASE) answer these business questions about our data.


-- 1. List all products that are low stock (under 30 units)
--    ordered by stock quantity ascending

-- 2. What is the total value of all inventory?
--    (Hint: price * stock_quantity for each product, then sum it all)

-- 3. How many orders are in each status?
--    Show status and count, ordered by count descending

-- 4. What is the most expensive product in the entire catalog?
--    Show only that one product

-- 5. What is the average price of products grouped by category_id?
--    Only show categories where the average price is above $50

-- 6. Label every order as 'Recent' if placed in 2025,
--    or 'Old' if placed before 2025. Show order id, customer_id,
--    order_date, and the label

-- 7. How many products are in each price tier?
--    Budget (under $30), Mid Range ($30–$100), Premium (over $100)
--    Show the tier name and count
Work on this until 8PM

