export interface WindowFunctionProblem {
  id: string;
  problemNumber: number;
  title: string;
  difficulty: 'Intermediate' | 'Advanced';
  topic: string;
  objective: string;
  question: string;
  solution: string;
}

export const WINDOW_FUNCTION_PROBLEMS: WindowFunctionProblem[] = [
  {
    id: 'wf-ref-1',
    problemNumber: 1,
    title: 'Galactic Customer Revenue Breakdown',
    difficulty: 'Intermediate',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Analyze Revenue Contributions by Customer',
    question: "Track each customer's contribution to the Zlacksys 19 treasury.",
    solution: "SELECT customerid, orderid, totalamount, SUM(totalamount) OVER(PARTITION BY customerid) as customer_total_spend FROM orders;"
  },
  {
    id: 'wf-ref-2',
    problemNumber: 2,
    title: 'The Interstellar Sales Tracker 9000',
    difficulty: 'Intermediate',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Calculate Running Totals of Product Sales Revenue by Order Date',
    question: 'Compute a running total of product sales by cosmic order date.',
    solution: "SELECT orderid, orderdate, totalamount, SUM(totalamount) OVER(ORDER BY orderdate ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) as running_sales_total FROM orders;"
  },
  {
    id: 'wf-ref-5',
    problemNumber: 5,
    title: 'Customer Spending, Averaged and Analyzed',
    difficulty: 'Intermediate',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Calculate Average Order Value Per Customer for Spending Insights',
    question: "Compare every order to the customer's average; no hyperspace math required.",
    solution: "SELECT customerid, orderid, totalamount, AVG(totalamount) OVER(PARTITION BY customerid) as customer_avg_spend FROM orders;"
  },
  {
    id: 'wf-ref-7',
    problemNumber: 7,
    title: 'Species Spending Champions',
    difficulty: 'Advanced',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Find the Highest Average Revenue Customers Within Each Species',
    question: 'Find customers whose average revenue matches the top spenders of their species.',
    solution: "WITH AvgRevenue AS (SELECT customerid, species, AVG(totalamount) OVER(PARTITION BY species) as avg_spec_rev, AVG(totalamount) OVER(PARTITION BY customerid) as cust_avg FROM customers c JOIN orders o ON c.customerid = o.customerid) SELECT DISTINCT customerid, species, cust_avg as averagerevenue FROM AvgRevenue WHERE cust_avg >= avg_spec_rev;"
  },
  {
    id: 'wf-ref-8',
    problemNumber: 8,
    title: 'Five Transaction Trail Tracker',
    difficulty: 'Intermediate',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Analyze Customer Spending Trends with Rolling Transaction Totals',
    question: "Measure each customer's spending trend over their last five transactions.",
    solution: "SELECT customerid, orderid, orderdate, totalamount, SUM(totalamount) OVER(PARTITION BY customerid ORDER BY orderdate ROWS BETWEEN 4 PRECEDING AND CURRENT ROW) as last_5_spend FROM orders;"
  },
  {
    id: 'wf-ref-9',
    problemNumber: 9,
    title: 'Lowest Deals in the Galaxy',
    difficulty: 'Intermediate',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Find the Minimum Product Price Per Category with Comparative Pricing',
    question: 'Identify the lowest-priced product per category and compare it to the current price.',
    solution: "SELECT productid, name, category, price, MIN(price) OVER(PARTITION BY category) as min_category_price FROM products;"
  },
  {
    id: 'wf-ref-10',
    problemNumber: 10,
    title: 'The Galactic Max Order Hunt',
    difficulty: 'Intermediate',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Identify Each Customer’s Maximum Order Value Sorted by Date',
    question: "Discover each customer's largest single order; sorted by time.",
    solution: "SELECT customerid, orderid, orderdate, totalamount, MAX(totalamount) OVER(PARTITION BY customerid) as max_customer_order FROM orders;"
  },
  {
    id: 'wf-ref-11',
    problemNumber: 11,
    title: 'The Largest Order in the Galaxy',
    difficulty: 'Intermediate',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Calculate the Highest Order Value Across All Customers',
    question: 'Reveal every order that matches the highest total ever placed.',
    solution: "SELECT orderid, customerid, totalamount, MAX(totalamount) OVER() as max_ever_amount FROM orders;"
  },
  {
    id: 'wf-ref-12',
    problemNumber: 12,
    title: 'Interstellar Spending Sprees',
    difficulty: 'Intermediate',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Measure Customer Spending Patterns with Rolling Three-Order Averages',
    question: 'Track rolling 3-order spending averages to find cosmic big spenders.',
    solution: "SELECT customerid, orderid, totalamount, AVG(totalamount) OVER(PARTITION BY customerid ORDER BY orderdate ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) as rolling_3_avg FROM orders;"
  },
  {
    id: 'wf-ref-13',
    problemNumber: 13,
    title: 'Order Volume, Customer by Customer',
    difficulty: 'Intermediate',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Calculate Total Orders Per Customer with Individual Order Details',
    question: 'Count total orders per customer and display them alongside each order.',
    solution: "SELECT orderid, customerid, COUNT(orderid) OVER(PARTITION BY customerid) as total_customer_orders FROM orders;"
  },
  {
    id: 'wf-ref-14',
    problemNumber: 14,
    title: 'Customer Line-Items in the Last 7 Days',
    difficulty: 'Intermediate',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Track Customer Purchasing Intensity with a Rolling Seven-Day Count',
    question: 'For each order detail, count the customer’s line items over a rolling seven-day window.',
    solution: "SELECT o.orderid, o.customerid, o.orderdate, od.orderdetailid, COUNT(od.orderdetailid) OVER(PARTITION BY o.customerid ORDER BY o.orderdate RANGE BETWEEN INTERVAL '7' DAY PRECEDING AND CURRENT ROW) as customer_lineitems_last_7d FROM orders o JOIN orderdetails od ON o.orderid = od.orderid;"
  },
  {
    id: 'wf-ref-15',
    problemNumber: 15,
    title: 'Galactic High Spenders by Week',
    difficulty: 'Advanced',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Track Weekly Top-Spending Customers with Aggregate Window Functions',
    question: 'Discover which customers spend the most credits each week at Xorthax’s trading post.',
    solution: "SELECT customerid, week_start, total_spend, FIRST_VALUE(customerid) OVER(PARTITION BY week_start ORDER BY total_spend DESC) as top_spender FROM weekly_spend;"
  },
  {
    id: 'wf-ref-16',
    problemNumber: 16,
    title: '30 Days of Distinct Artifacts',
    difficulty: 'Intermediate',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Count Unique Artifacts Sold by Category in the Last 30 Days',
    question: 'Measure the unique items sold per category over the last month.',
    solution: "SELECT category, COUNT(DISTINCT productid) OVER(PARTITION BY category) as unique_artifacts FROM products;"
  },
  {
    id: 'wf-ref-17',
    problemNumber: 17,
    title: 'Order by Order, One by One',
    difficulty: 'Intermediate',
    topic: 'ROW_NUMBER',
    objective: 'Identify Each Customer’s Chronological Order Sequence',
    question: "Assign a row number to each customer's orders based on the order date.",
    solution: "SELECT customerid, orderid, orderdate, ROW_NUMBER() OVER(PARTITION BY customerid ORDER BY orderdate ASC) as chronological_seq FROM orders;"
  },
  {
    id: 'wf-ref-18',
    problemNumber: 18,
    title: 'The First Transaction Initiative',
    difficulty: 'Advanced',
    topic: 'CTE WITH WINDOW FUNCTION',
    objective: 'Find Each Customer’s Earliest Recorded Transaction Date',
    question: 'Find the very first recorded purchase for every galactic customer.',
    solution: "WITH RankedTrans AS (SELECT customerid, transactionid, transactiondate, ROW_NUMBER() OVER(PARTITION BY customerid ORDER BY transactiondate ASC) as rn FROM transaction) SELECT customerid, transactionid, transactiondate FROM RankedTrans WHERE rn = 1;"
  },
  {
    id: 'wf-ref-19',
    problemNumber: 19,
    title: 'Top Suppliers of the Trade Federation',
    difficulty: 'Intermediate',
    topic: 'CTE WITH WINDOW FUNCTION',
    objective: 'Rank Intergalactic Suppliers by Unique Product Diversity',
    question: 'Rank suppliers by the diversity of products they provide.',
    solution: "WITH SupplierDiversity AS (SELECT supplierid, COUNT(DISTINCT category) as unique_categories FROM products GROUP BY supplierid) SELECT supplierid, unique_categories, ROW_NUMBER() OVER(ORDER BY unique_categories DESC) as diversity_rank FROM SupplierDiversity;"
  },
  {
    id: 'wf-ref-20',
    problemNumber: 20,
    title: 'Species Revenue Rankings',
    difficulty: 'Intermediate',
    topic: 'CTE WITH WINDOW FUNCTION',
    objective: 'Compare Customer Species by Total Revenue Contribution',
    question: 'Rank customer species by total revenue: from Draconians to Xelorianae.',
    solution: "WITH SpeciesRev AS (SELECT species, SUM(totalamount) as total_rev FROM customers c JOIN orders o ON c.customerid = o.customerid GROUP BY species) SELECT species, total_rev, RANK() OVER(ORDER BY total_rev DESC) as species_rank FROM SpeciesRev;"
  },
  {
    id: 'wf-ref-21',
    problemNumber: 21,
    title: 'The Peak Stock Protocol',
    difficulty: 'Advanced',
    topic: 'CTE WITH WINDOW FUNCTION',
    objective: 'Find the Highest Stock Level per Product Across the Galaxy',
    question: 'Display the record with the highest inventory for each product in the galaxy.',
    solution: "WITH RankedStock AS (SELECT productid, quantityavailable, location, ROW_NUMBER() OVER(PARTITION BY productid ORDER BY quantityavailable DESC) as rn FROM inventory) SELECT productid, quantityavailable, location FROM RankedStock WHERE rn = 1;"
  },
  {
    id: 'wf-ref-22',
    problemNumber: 22,
    title: 'Clone Order Detector',
    difficulty: 'Advanced',
    topic: 'CTE WITH WINDOW FUNCTION',
    objective: 'Find and Analyze Duplicate Customer Orders by Date and Amount',
    question: 'Identify duplicate orders by customer, date, and total ... and assign row numbers.',
    solution: "WITH RankedOrders AS (SELECT customerid, orderdate, totalamount, orderid, ROW_NUMBER() OVER(PARTITION BY customerid, orderdate, totalamount ORDER BY orderid ASC) as clone_rn FROM orders) SELECT * FROM RankedOrders WHERE clone_rn > 1;"
  },
  {
    id: 'wf-ref-23',
    problemNumber: 23,
    title: 'Top 3 Galactic Bestsellers',
    difficulty: 'Intermediate',
    topic: 'CTE WITH WINDOW FUNCTION',
    objective: 'Identify the Three Most Sold Products Across the Galaxy',
    question: 'Rank products based on total quantity sold and highlight the top 3.',
    solution: "WITH ProdSales AS (SELECT productid, SUM(quantity) as total_sold FROM orderdetails GROUP BY productid), RankedSales AS (SELECT productid, total_sold, DENSE_RANK() OVER(ORDER BY total_sold DESC) as rnk FROM ProdSales) SELECT productid, total_sold FROM RankedSales WHERE rnk <= 3;"
  },
  {
    id: 'wf-ref-24',
    problemNumber: 24,
    title: 'Species Spending Standings',
    difficulty: 'Intermediate',
    topic: 'CTE WITH WINDOW FUNCTION',
    objective: 'Rank Customers by Total Spending Within Their Species Groups',
    question: "Rank customers within their species by how much they spent on Xorthax's wares.",
    solution: "WITH CustSpend AS (SELECT customerid, species, SUM(totalamount) as spend FROM customers c JOIN orders o ON c.customerid = o.customerid GROUP BY customerid, species) SELECT species, customerid, spend, RANK() OVER(PARTITION BY species ORDER BY spend DESC) as species_spend_rank FROM CustSpend;"
  },
  {
    id: 'wf-ref-25',
    problemNumber: 25,
    title: 'Most Popular Products in the Galaxy',
    difficulty: 'Intermediate',
    topic: 'CTE WITH WINDOW FUNCTION',
    objective: 'Rank Galactic Products by Total Quantity Sold and Popularity',
    question: 'Determine which products lead in sales volume across the stars.',
    solution: "WITH TotSales AS (SELECT productid, SUM(quantity) as total_qty FROM orderdetails GROUP BY productid) SELECT p.productid, p.name, t.total_qty, RANK() OVER(ORDER BY t.total_qty DESC) as popularity_rank FROM products p JOIN TotSales t ON p.productid = t.productid;"
  },
  {
    id: 'wf-ref-26',
    problemNumber: 26,
    title: 'Supplier Showdown',
    difficulty: 'Intermediate',
    topic: 'CTE WITH WINDOW FUNCTION',
    objective: 'Evaluate Suppliers by Number of Unique Products Supplied',
    question: 'Rank suppliers by how many unique products they offer the galaxy.',
    solution: "SELECT supplierid, COUNT(productid) as prod_count, RANK() OVER(ORDER BY COUNT(productid) DESC) as supplier_rank FROM products GROUP BY supplierid;"
  },
  {
    id: 'wf-ref-27',
    problemNumber: 27,
    title: '5-Transaction Tally Tracker',
    difficulty: 'Intermediate',
    topic: 'CTE WITH WINDOW FUNCTION',
    objective: 'Analyze Customer Transaction Patterns Using Rolling Sums and Order Rankings',
    question: "Calculate a rolling sum of each customer's last 5 orders and rank them accordingly.",
    solution: "SELECT customerid, orderid, totalamount, SUM(totalamount) OVER(PARTITION BY customerid ORDER BY orderdate ROWS BETWEEN 4 PRECEDING AND CURRENT ROW) as last_5_tally FROM orders;"
  },
  {
    id: 'wf-ref-28',
    problemNumber: 28,
    title: 'Species Revenue Leaderboard',
    difficulty: 'Intermediate',
    topic: 'DENSE_RANK',
    objective: 'Compare Species by Total Revenue to Identify Top-Earning Groups',
    question: "Find out which species are Xorthax's most valuable patrons by revenue.",
    solution: "SELECT species, SUM(totalamount) as revenue, DENSE_RANK() OVER(ORDER BY SUM(totalamount) DESC) as revenue_rank FROM customers c JOIN orders o ON c.customerid = o.customerid GROUP BY species;"
  },
  {
    id: 'wf-ref-29',
    problemNumber: 29,
    title: 'Category Revenue Rankings',
    difficulty: 'Intermediate',
    topic: 'DENSE_RANK',
    objective: 'Rank Product Categories by Total Sales with Tie-Aware Revenue Comparison',
    question: 'Assign fair, tied-aware ranks to product categories based on their total sales.',
    solution: "SELECT category, SUM(quantity * unitprice) as revenue, DENSE_RANK() OVER(ORDER BY SUM(quantity * unitprice) DESC) as cat_rank FROM products p JOIN orderdetails od ON p.productid = od.productid GROUP BY category;"
  },
  {
    id: 'wf-ref-30',
    problemNumber: 30,
    title: 'Order Titans of the Stars',
    difficulty: 'Intermediate',
    topic: 'DENSE_RANK',
    objective: 'Rank Customers by Number of Orders and Compare Tie Handling',
    question: 'Spot the customers with the most orders and compare their rankings.',
    solution: "SELECT customerid, COUNT(orderid) as order_count, DENSE_RANK() OVER(ORDER BY COUNT(orderid) DESC) as titan_rank FROM orders GROUP BY customerid;"
  },
  {
    id: 'wf-ref-31',
    problemNumber: 31,
    title: 'Category Spend Royalty',
    difficulty: 'Advanced',
    topic: 'CTE WITH WINDOW FUNCTION',
    objective: 'Rank Customers by Total Spending Within Each Product Category',
    question: 'Rank customers by total spending within each product category.',
    solution: "WITH CatSpend AS (SELECT o.customerid, p.category, SUM(od.quantity * od.unitprice) as spend FROM orders o JOIN orderdetails od ON o.orderid = od.orderid JOIN products p ON od.productid = p.productid GROUP BY o.customerid, p.category) SELECT customerid, category, spend, ROW_NUMBER() OVER(PARTITION BY category ORDER BY spend DESC) as category_rank FROM CatSpend;"
  },
  {
    id: 'wf-ref-32',
    problemNumber: 32,
    title: 'First Contact by Category',
    difficulty: 'Intermediate',
    topic: 'CTE WITH WINDOW FUNCTION',
    objective: 'Find Each Customer’s Earliest Purchase in Every Product Category',
    question: 'Rank customers by total spending within each product category.',
    solution: "WITH RankedOrders AS (SELECT o.customerid, p.category, o.orderdate, ROW_NUMBER() OVER(PARTITION BY o.customerid, p.category ORDER BY o.orderdate ASC) as rn FROM orders o JOIN orderdetails od ON o.orderid = od.orderid JOIN products p ON od.productid = p.productid) SELECT customerid, category, orderdate FROM RankedOrders WHERE rn = 1;"
  },
  {
    id: 'wf-ref-33',
    problemNumber: 33,
    title: 'Galactic Spending Tiers',
    difficulty: 'Intermediate',
    topic: 'NTILE',
    objective: 'Divide Customers into Four Spending Levels Within Their Species',
    question: 'Segment customers into 4 spending levels within their species.',
    solution: "WITH SpendTotals AS (SELECT customerid, species, SUM(totalamount) as spend FROM customers c JOIN orders o ON c.customerid = o.customerid GROUP BY customerid, species) SELECT species, customerid, spend, NTILE(4) OVER(PARTITION BY species ORDER BY spend DESC) as spending_tier FROM SpendTotals;"
  },
  {
    id: 'wf-ref-34',
    problemNumber: 34,
    title: 'Five Tiers of Product Fame',
    difficulty: 'Intermediate',
    topic: 'NTILE',
    objective: 'Group Products by Sales Volume into Five Popularity Tiers',
    question: 'Classify products into 5 groups based on total quantity sold.',
    solution: "WITH ProdSales AS (SELECT productid, SUM(quantity) as total_sold FROM orderdetails GROUP BY productid) SELECT p.productid, p.name, ps.total_sold, NTILE(5) OVER(ORDER BY ps.total_sold DESC) as popularity_tier FROM products p JOIN ProdSales ps ON p.productid = ps.productid;"
  },
  {
    id: 'wf-ref-35',
    problemNumber: 35,
    title: 'Customer Frequency Classes',
    difficulty: 'Intermediate',
    topic: 'NTILE',
    objective: 'Segment Customers by Order Frequency into Three Transaction Tiers',
    question: 'Group customers by how often they place orders at Xorthax\'s post.',
    solution: "WITH Frequency AS (SELECT customerid, COUNT(orderid) as order_count FROM orders GROUP BY customerid) SELECT customerid, order_count, NTILE(3) OVER(ORDER BY order_count DESC) as frequency_tier FROM Frequency;"
  },
  {
    id: 'wf-ref-36',
    problemNumber: 36,
    title: 'Stock Level Stratification',
    difficulty: 'Intermediate',
    topic: 'NTILE',
    objective: 'Group Products by Inventory Levels into Four Category-Based Stock Tiers',
    question: 'Assign products to 4 tiers based on their current inventory levels.',
    solution: "SELECT p.category, p.productid, i.quantityavailable, NTILE(4) OVER(PARTITION BY p.category ORDER BY i.quantityavailable ASC) as stock_tier FROM products p JOIN inventory i ON p.productid = i.productid;"
  },
  {
    id: 'wf-ref-37',
    problemNumber: 37,
    title: 'Supplier Pricing Pyramid',
    difficulty: 'Intermediate',
    topic: 'NTILE',
    objective: 'Group Suppliers by Average Product Cost into Three Pricing Tiers',
    question: 'Divide suppliers into 3 pricing bands based on average product cost.',
    solution: "WITH AvgSuppPrice AS (SELECT supplierid, AVG(price) as avg_price FROM products GROUP BY supplierid) SELECT s.supplierid, s.name, asp.avg_price, NTILE(3) OVER(ORDER BY asp.avg_price DESC) as supplier_pricing_tier FROM suppliers s JOIN AvgSuppPrice asp ON s.supplierid = asp.supplierid;"
  },
  {
    id: 'wf-ref-38',
    problemNumber: 38,
    title: 'Species-Based Order Tiers',
    difficulty: 'Intermediate',
    topic: 'NTILE',
    objective: 'Group Orders by Total Amount into Four Spending Levels per Species',
    question: 'Rank orders into 4 spending groups within each species.',
    solution: "SELECT c.species, o.orderid, o.totalamount, NTILE(4) OVER(PARTITION BY c.species ORDER BY o.totalamount DESC) as order_spend_tier FROM customers c JOIN orders o ON c.customerid = o.customerid;"
  },
  {
    id: 'wf-ref-39',
    problemNumber: 39,
    title: 'The Rare and the Profitable',
    difficulty: 'Advanced',
    topic: 'NTILE',
    objective: 'Identify High-Revenue Products Among Low-Inventory Items Using Recent Sales Data',
    question: 'Group low-inventory products by revenue to find which rare items sell best.',
    solution: "WITH LowStock AS (SELECT p.productid, p.name, p.category, i.quantityavailable, SUM(od.quantity * od.unitprice) as revenue FROM products p JOIN inventory i ON p.productid = i.productid JOIN orderdetails od ON p.productid = od.productid WHERE i.quantityavailable < 50 GROUP BY p.productid, p.name, p.category, i.quantityavailable) SELECT *, NTILE(3) OVER(PARTITION BY category ORDER BY revenue DESC) as profitability_tier FROM LowStock;"
  },
  {
    id: 'wf-ref-40',
    problemNumber: 40,
    title: 'Species Revenue Classifications',
    difficulty: 'Intermediate',
    topic: 'NTILE',
    objective: 'Group Species by Total Revenue into Five Spending Tiers',
    question: "Rank species into 5 tiers based on total spending at Xorthax's post.",
    solution: "WITH SpecRev AS (SELECT species, SUM(totalamount) as revenue FROM customers c JOIN orders o ON c.customerid = o.customerid GROUP BY species) SELECT species, revenue, NTILE(5) OVER(ORDER BY revenue DESC) as species_revenue_tier FROM SpecRev;"
  },
  {
    id: 'wf-ref-41',
    problemNumber: 41,
    title: 'The First Order Ever Placed',
    difficulty: 'Intermediate',
    topic: 'FIRST_VALUE',
    objective: 'Find Each Customer’s Earliest Order Date and Amount in the Galactic Trading Post',
    question: 'Find the earliest order date and amount for every customer in the galaxy.',
    solution: "SELECT DISTINCT customerid, FIRST_VALUE(orderdate) OVER(PARTITION BY customerid ORDER BY orderdate ASC) as earliest_date, FIRST_VALUE(totalamount) OVER(PARTITION BY customerid ORDER BY orderdate ASC) as earliest_amount FROM orders;"
  },
  {
    id: 'wf-ref-42',
    problemNumber: 42,
    title: 'Species Transaction Origins',
    difficulty: 'Intermediate',
    topic: 'FIRST_VALUE',
    objective: 'Find the Earliest Recorded Transaction Date for Each Customer Species',
    question: 'Identify the first transaction date for customers of each species.',
    solution: "SELECT DISTINCT c.species, FIRST_VALUE(t.transactiondate) OVER(PARTITION BY c.species ORDER BY t.transactiondate ASC) as first_transaction_date FROM customers c JOIN transaction t ON c.customerid = t.customerid;"
  },
  {
    id: 'wf-ref-43',
    problemNumber: 43,
    title: 'The Pioneer Product in Every Category',
    difficulty: 'Intermediate',
    topic: 'FIRST_VALUE',
    objective: 'Identify the First Product Sold and Its Earliest Sale Date by Category',
    question: 'Reveal which product sold first in each category and when.',
    solution: "SELECT DISTINCT p.category, FIRST_VALUE(p.name) OVER(PARTITION BY p.category ORDER BY o.orderdate ASC) as pioneer_product_name, FIRST_VALUE(o.orderdate) OVER(PARTITION BY p.category ORDER BY o.orderdate ASC) as pioneer_sale_date FROM products p JOIN orderdetails od ON p.productid = od.productid JOIN orders o ON od.orderid = o.orderid;"
  },
  {
    id: 'wf-ref-44',
    problemNumber: 44,
    title: 'Loyalty Group Order Milestones',
    difficulty: 'Intermediate',
    topic: 'FIRST_VALUE',
    objective: 'Determine the Earliest Order Date and First Customer for Each Loyalty Tier',
    question: 'Track the first order date for each customer loyalty tier.',
    solution: "SELECT DISTINCT c.loyaltystatus, FIRST_VALUE(c.customerid) OVER(PARTITION BY c.loyaltystatus ORDER BY o.orderdate ASC) as pioneer_customer, FIRST_VALUE(o.orderdate) OVER(PARTITION BY c.loyaltystatus ORDER BY o.orderdate ASC) as milestone_order_date FROM customers c JOIN orders o ON c.customerid = o.customerid;"
  },
  {
    id: 'wf-ref-45',
    problemNumber: 45,
    title: 'The Final Purchase Report',
    difficulty: 'Intermediate',
    topic: 'LAST_VALUE',
    objective: 'Find Each Customer’s Most Recent Order Date, ID, and Purchase Amount',
    question: 'Discover the most recent order date and amount for every customer.',
    solution: "SELECT DISTINCT customerid, LAST_VALUE(orderdate) OVER(PARTITION BY customerid ORDER BY orderdate ASC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) as last_order_date FROM orders;"
  },
  {
    id: 'wf-ref-46',
    problemNumber: 46,
    title: 'The Final Product per Category',
    difficulty: 'Intermediate',
    topic: 'LAST_VALUE',
    objective: 'Find the Most Recently Sold Product and Its Sale Date by Category',
    question: 'Identify the most recent product sold in each category and when it sold.',
    solution: "SELECT DISTINCT p.category, LAST_VALUE(p.productid) OVER(PARTITION BY p.category ORDER BY o.orderdate ASC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) as last_product_id FROM products p JOIN orderdetails od ON p.productid = od.productid JOIN orders o ON od.orderid = o.orderid;"
  },
  {
    id: 'wf-ref-47',
    problemNumber: 47,
    title: 'Species Transaction Wrap-Up',
    difficulty: 'Intermediate',
    topic: 'LAST_VALUE',
    objective: 'Identify the Most Recent Transaction Date by Customer Species',
    question: 'Find the latest transaction date for each species in the galaxy.',
    solution: "SELECT DISTINCT c.species, LAST_VALUE(t.transactiondate) OVER(PARTITION BY c.species ORDER BY t.transactiondate ASC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) as last_transaction_date FROM customers c JOIN transaction t ON c.customerid = t.customerid;"
  },
  {
    id: 'wf-ref-48',
    problemNumber: 48,
    title: 'Last Fulfillments by Supplier',
    difficulty: 'Intermediate',
    topic: 'LAST_VALUE',
    objective: 'Find Each Supplier’s Most Recent Fulfilled Order and Delivery Date',
    question: 'Reveal the final order date handled by each interstellar supplier.',
    solution: "SELECT DISTINCT p.supplierid, LAST_VALUE(o.orderdate) OVER(PARTITION BY p.supplierid ORDER BY o.orderdate ASC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) as last_fulfillment_date FROM products p JOIN orderdetails od ON p.productid = od.productid JOIN orders o ON od.orderid = o.orderid;"
  },
  {
    id: 'wf-ref-49',
    problemNumber: 49,
    title: 'The Second Order Chronicles',
    difficulty: 'Intermediate',
    topic: 'NTH_VALUE',
    objective: 'Find Each Customer’s Second Order Date and Purchase Amount',
    question: "Uncover each customer's second recorded order and its amount.",
    solution: "SELECT DISTINCT customerid, NTH_VALUE(orderdate, 2) OVER(PARTITION BY customerid ORDER BY orderdate ASC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) as second_order_date FROM orders;"
  },
  {
    id: 'wf-ref-50',
    problemNumber: 50,
    title: 'Almost Famous: Second Place Products',
    difficulty: 'Intermediate',
    topic: 'NTH_VALUE',
    objective: 'Identify the Second Best-Selling Product by Category and Total Sales',
    question: 'List the second most popular product in every category by total sales.',
    solution: "WITH SortedProducts AS (SELECT p.category, p.name, SUM(od.quantity) as sales, NTH_VALUE(p.name, 2) OVER(PARTITION BY p.category ORDER BY SUM(od.quantity) DESC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) as second_best_product FROM products p JOIN orderdetails od ON p.productid = od.productid GROUP BY p.category, p.name) SELECT DISTINCT category, second_best_product FROM SortedProducts;"
  },
  {
    id: 'wf-ref-51',
    problemNumber: 51,
    title: 'The Bronze Revenue Medalists',
    difficulty: 'Intermediate',
    topic: 'NTH_VALUE',
    objective: 'Find the Third Highest Revenue-Generating Customer by Species',
    question: 'Identify the third highest revenue-generating customer within each species.',
    solution: "WITH SpeciesRev AS (SELECT c.species, c.customerid, SUM(o.totalamount) as revenue FROM customers c JOIN orders o ON c.customerid = o.customerid GROUP BY c.species, c.customerid) SELECT DISTINCT species, NTH_VALUE(customerid, 3) OVER(PARTITION BY species ORDER BY revenue DESC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) as bronze_customer FROM SpeciesRev;"
  },
  {
    id: 'wf-ref-52',
    problemNumber: 52,
    title: 'The Fifth Fulfillment',
    difficulty: 'Intermediate',
    topic: 'NTH_VALUE',
    objective: 'Find Each Supplier’s Fifth Largest Order Amount and Fulfillment Date',
    question: 'Reveal the fifth largest order completed by each supplier including date and amount.',
    solution: "SELECT DISTINCT p.supplierid, NTH_VALUE(o.totalamount, 5) OVER(PARTITION BY p.supplierid ORDER BY o.totalamount DESC ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) as fifth_largest_order FROM products p JOIN orderdetails od ON p.productid = od.productid JOIN orders o ON od.orderid = o.orderid;"
  },
  {
    id: 'wf-ref-53',
    problemNumber: 53,
    title: 'The Next Order Countdown',
    difficulty: 'Intermediate',
    topic: 'LEAD',
    objective: 'Track Each Customer’s Order History and Their Next Purchase Date',
    question: 'Show each customer\'s order along with the date of their next one, if it exists.',
    solution: "SELECT customerid, orderid, orderdate, LEAD(orderdate, 1) OVER(PARTITION BY customerid ORDER BY orderdate ASC) as next_order_date FROM orders;"
  },
  {
    id: 'wf-ref-54',
    problemNumber: 54,
    title: 'Product Pairs in Category Time',
    difficulty: 'Intermediate',
    topic: 'LEAD',
    objective: 'Analyze Consecutive Product Sales and Category-Based Order Sequences',
    question: 'List each product sale and the next item sold in its category by date.',
    solution: "SELECT p.category, p.productid, o.orderdate, LEAD(p.productid, 1) OVER(PARTITION BY p.category ORDER BY o.orderdate ASC) as next_product_sold FROM products p JOIN orderdetails od ON p.productid = od.productid JOIN orders o ON od.orderid = o.orderid;"
  },
  {
    id: 'wf-ref-55',
    problemNumber: 55,
    title: 'Future Funds Forecast',
    difficulty: 'Intermediate',
    topic: 'LEAD',
    objective: 'Track Each Customer’s Current and Second Upcoming Transaction Details',
    question: 'For every transaction, show the second upcoming purchase for that customer if available.',
    solution: "SELECT customerid, transactionid, amount, LEAD(transactionid, 2) OVER(PARTITION BY customerid ORDER BY transactiondate ASC) as second_next_trans_id FROM transaction;"
  },
  {
    id: 'wf-ref-56',
    problemNumber: 56,
    title: 'Species Spending, Shift by Shift',
    difficulty: 'Intermediate',
    topic: 'LEAD',
    objective: 'Compare Consecutive Customer Order Totals Within Each Species Group',
    question: 'Show each customer\'s total order amount and that of the next same-species customer.',
    solution: "SELECT c.species, o.customerid, o.orderdate, o.totalamount, LEAD(o.totalamount, 1) OVER(PARTITION BY c.species ORDER BY o.orderdate ASC) as next_species_order_amount FROM customers c JOIN orders o ON c.customerid = o.customerid;"
  },
  {
    id: 'wf-ref-57',
    problemNumber: 57,
    title: 'Order Histories, One Step Back',
    difficulty: 'Intermediate',
    topic: 'LAG',
    objective: 'Compare Current and Previous Order Dates for Each Customer',
    question: 'List each order along with the date of the previous one placed by the same customer.',
    solution: "SELECT customerid, orderid, orderdate, LAG(orderdate, 1) OVER(PARTITION BY customerid ORDER BY orderdate ASC) as previous_order_date FROM orders;"
  },
  {
    id: 'wf-ref-58',
    problemNumber: 58,
    title: 'Reverse Product Lineage',
    difficulty: 'Intermediate',
    topic: 'LAG',
    objective: 'Compare Each Product Sold with the One Before It in the Same Category',
    question: 'Track each product sold in reverse, showing its category and the item before it.',
    solution: "SELECT p.category, p.productid, o.orderdate, LAG(p.productid, 1) OVER(PARTITION BY p.category ORDER BY o.orderdate ASC) as previous_product_sold FROM products p JOIN orderdetails od ON p.productid = od.productid JOIN orders o ON od.orderid = o.orderid;"
  },
  {
    id: 'wf-ref-59',
    problemNumber: 59,
    title: 'Two Transactions Ago...',
    difficulty: 'Intermediate',
    topic: 'LAG',
    objective: 'Analyze Each Customer’s Transaction History with Their Transaction from Two Periods Ago',
    question: 'Display each transaction alongside the one that occurred two transactions earlier for the same customer.',
    solution: "SELECT customerid, transactionid, amount, LAG(transactionid, 2) OVER(PARTITION BY customerid ORDER BY transactiondate ASC) as trans_two_periods_ago FROM transaction;"
  },
  {
    id: 'wf-ref-60',
    problemNumber: 60,
    title: 'Payment Patterns Revealed',
    difficulty: 'Intermediate',
    topic: 'LAG',
    objective: 'Compare Each Customer’s Current and Previous Payment Amounts Over Time',
    question: 'Track each customer\'s past and present payments using lag().',
    solution: "SELECT customerid, transactiondate, amount, LAG(amount, 1) OVER(PARTITION BY customerid ORDER BY transactiondate ASC) as previous_payment_amount FROM transaction;"
  },
  {
    id: 'wf-ref-61',
    problemNumber: 61,
    title: 'Percent Rank: Species Spending Edition',
    difficulty: 'Intermediate',
    topic: 'PERCENT_RANK',
    objective: 'Compare Customer Spending Across Species by Relative Ranking and Percentage Share',
    question: 'Calculate each customer\'s percent rank for spending within their species.',
    solution: "WITH SpendTotals AS (SELECT customerid, species, SUM(totalamount) as spend FROM customers c JOIN orders o ON c.customerid = o.customerid GROUP BY customerid, species) SELECT species, customerid, spend, PERCENT_RANK() OVER(PARTITION BY species ORDER BY spend DESC) as percent_rank_species FROM SpendTotals;"
  },
  {
    id: 'wf-ref-62',
    problemNumber: 62,
    title: 'Relative Product Popularity',
    difficulty: 'Intermediate',
    topic: 'PERCENT_RANK',
    objective: 'Evaluate Product Sales Performance Within Each Category by Relative Popularity and Rank Percentage',
    question: 'Rank products within categories based on quantity sold as a percentage.',
    solution: "WITH Sales AS (SELECT p.category, p.name, SUM(od.quantity) as sold FROM products p JOIN orderdetails od ON p.productid = od.productid GROUP BY p.category, p.name) SELECT category, name, sold, PERCENT_RANK() OVER(PARTITION BY category ORDER BY sold DESC) as popularity_percent_rank FROM Sales;"
  },
  {
    id: 'wf-ref-63',
    problemNumber: 63,
    title: 'Transaction Percentile Tracker',
    difficulty: 'Intermediate',
    topic: 'PERCENT_RANK',
    objective: 'Measure Each Transaction’s Relative Standing Among All Records Using Percentage-Based Ranking',
    question: 'Evaluate transactions by how they rank percent-wise among all others.',
    solution: "SELECT transactionid, amount, PERCENT_RANK() OVER(ORDER BY amount DESC) as transaction_percent_rank FROM transaction;"
  },
  {
    id: 'wf-ref-64',
    problemNumber: 64,
    title: 'Supplier Pricing Percentiles',
    difficulty: 'Intermediate',
    topic: 'PERCENT_RANK',
    objective: 'Rank Suppliers by Average Product Price to Evaluate Competitive Pricing Performance',
    question: 'Determine where each supplier falls in percent rank by average price.',
    solution: "WITH SuppAvg AS (SELECT supplierid, AVG(price) as avg_p FROM products GROUP BY supplierid) SELECT s.supplierid, s.name, sa.avg_p, PERCENT_RANK() OVER(ORDER BY sa.avg_p DESC) as supplier_pricing_percentile FROM suppliers s JOIN SuppAvg sa ON s.supplierid = sa.supplierid;"
  },
  {
    id: 'wf-ref-65',
    problemNumber: 65,
    title: 'Cumulative Spending by Species',
    difficulty: 'Intermediate',
    topic: 'CUME_DIST',
    objective: 'Visualize Spending Distribution Within Each Species to Understand Cumulative Contribution Patterns',
    question: 'Show each customer\'s cumulative distribution of total spending within their species.',
    solution: "WITH SpendTotals AS (SELECT customerid, species, SUM(totalamount) as spend FROM customers c JOIN orders o ON c.customerid = o.customerid GROUP BY customerid, species) SELECT species, customerid, spend, CUME_DIST() OVER(PARTITION BY species ORDER BY spend ASC) as cum_dist_species FROM SpendTotals;"
  },
  {
    id: 'wf-ref-66',
    problemNumber: 66,
    title: 'Cumulative Category Climb',
    difficulty: 'Intermediate',
    topic: 'CUME_DIST',
    objective: 'Compare Product Sales Within Each Category Using Cumulative Quantity Distribution Analysis',
    question: 'Evaluate how each product stacks up in quantity sold within its category.',
    solution: "WITH Sales AS (SELECT p.category, p.name, SUM(od.quantity) as sold FROM products p JOIN orderdetails od ON p.productid = od.productid GROUP BY p.category, p.name) SELECT category, name, sold, CUME_DIST() OVER(PARTITION BY category ORDER BY sold ASC) as quantity_cumulative_distribution FROM Sales;"
  },
  {
    id: 'wf-ref-67',
    problemNumber: 67,
    title: 'Supplier Price Curves',
    difficulty: 'Intermediate',
    topic: 'CUME_DIST',
    objective: 'Analyze Supplier Pricing Distribution to Compare Average Product Costs Across the Market',
    question: 'Calculate the cumulative distribution of average product prices per supplier.',
    solution: "WITH SuppPrice AS (SELECT supplierid, AVG(price) as avg_price FROM products GROUP BY supplierid) SELECT s.supplierid, s.name, sp.avg_price, CUME_DIST() OVER(ORDER BY sp.avg_price ASC) as price_cume_dist FROM suppliers s JOIN SuppPrice sp ON s.supplierid = sp.supplierid;"
  },
  {
    id: 'wf-ref-68',
    problemNumber: 68,
    title: 'Customer Revenue Trajectory',
    difficulty: 'Intermediate',
    topic: 'CUME_DIST',
    objective: 'Analyze Cumulative Revenue Distribution to Understand Customer Spending Patterns',
    question: 'Track the cumulative revenue distribution across all customers.',
    solution: "WITH CustRevenue AS (SELECT customerid, SUM(totalamount) as total_spent FROM orders GROUP BY customerid) SELECT customerid, total_spent, CUME_DIST() OVER(ORDER BY total_spent ASC) as spend_cume_dist FROM CustRevenue;"
  },
  {
    id: 'wf-ref-69',
    problemNumber: 69,
    title: 'Category Supplier Spending Footprint',
    difficulty: 'Advanced',
    topic: 'CUME_DIST',
    objective: 'Analyze Customer Spending Across Product Categories and Suppliers with Ranking and Cumulative Distribution',
    question: 'Rank customer spending within category-supplier groups and calculate cumulative distribution.',
    solution: "WITH CustCategorySpend AS (SELECT o.customerid, p.category, p.supplierid, SUM(od.quantity * od.unitprice) as spend FROM orders o JOIN orderdetails od ON o.orderid = od.orderid JOIN products p ON od.productid = p.productid GROUP BY o.customerid, p.category, p.supplierid) SELECT *, CUME_DIST() OVER(PARTITION BY category, supplierid ORDER BY spend ASC) as footprint_cume_dist FROM CustCategorySpend;"
  },
  {
    id: 'wf-ref-70',
    problemNumber: 70,
    title: 'Supplier Performance Matrix',
    difficulty: 'Advanced',
    topic: 'PERCENT_RANK',
    objective: 'Compare Supplier Revenue and Pricing Positions Within Product Categories for Performance Insights',
    question: 'Rank suppliers by revenue and percent-rank their pricing within each category.',
    solution: "WITH SupplierStats AS (SELECT p.category, p.supplierid, SUM(od.quantity * od.unitprice) as revenue, AVG(p.price) as avg_price FROM products p JOIN orderdetails od ON p.productid = od.productid GROUP BY p.category, p.supplierid) SELECT *, RANK() OVER(PARTITION BY category ORDER BY revenue DESC) as revenue_rank, PERCENT_RANK() OVER(PARTITION BY category ORDER BY avg_price ASC) as pricing_percent_rank FROM SupplierStats;"
  },
  {
    id: 'wf-ref-71',
    problemNumber: 71,
    title: 'Species Revenue Surge',
    difficulty: 'Intermediate',
    topic: 'CUME_DIST',
    objective: 'Identify Top Revenue-Generating Species and Examine Their Cumulative Contribution to Total Sales',
    question: 'Rank species by total revenue and track their cumulative revenue distribution.',
    solution: "WITH SpeciesRevenue AS (SELECT c.species, SUM(o.totalamount) as total_rev FROM customers c JOIN orders o ON c.customerid = o.customerid GROUP BY c.species) SELECT species, total_rev, RANK() OVER(ORDER BY total_rev DESC) as rev_rank, CUME_DIST() OVER(ORDER BY total_rev ASC) as rev_cume_dist FROM SpeciesRevenue;"
  },
  {
    id: 'wf-ref-72',
    problemNumber: 72,
    title: 'Running Sales by Category',
    difficulty: 'Advanced',
    topic: 'RUNNING TOTAL',
    objective: 'Rank Products by Sales Volume and Calculate Running Totals Within Each Category',
    question: 'Rank products by total quantity sold and compute the running sales total per category.',
    solution: "WITH ProdSales AS (SELECT p.category, p.productid, SUM(od.quantity) as total_sold FROM products p JOIN orderdetails od ON p.productid = od.productid GROUP BY p.category, p.productid) SELECT category, productid, total_sold, SUM(total_sold) OVER(PARTITION BY category ORDER BY total_sold DESC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) as running_cat_sales FROM ProdSales;"
  },
  {
    id: 'wf-ref-73',
    problemNumber: 73,
    title: 'Transaction Trail Analysis',
    difficulty: 'Intermediate',
    topic: 'LAG',
    objective: 'Compare Transaction Amounts Within Species by Ranking and Measuring Sequential Differences',
    question: 'Rank transactions within each species and compare to the previous one.',
    solution: "SELECT c.species, t.transactionid, t.amount, RANK() OVER(PARTITION BY c.species ORDER BY t.amount DESC) as trans_rank, t.amount - LAG(t.amount, 1) OVER(PARTITION BY c.species ORDER BY t.transactiondate ASC) as diff_from_previous FROM customers c JOIN transaction t ON c.customerid = t.customerid;"
  },
  {
    id: 'wf-ref-74',
    problemNumber: 74,
    title: 'Inventory Stack Ranks',
    difficulty: 'Advanced',
    topic: 'LEAD',
    objective: 'Rank Products by Stock Quantity and Measure Inventory Gaps Across Categories',
    question: 'Rank products by stock level and compute the difference from the next product.',
    solution: "SELECT p.category, p.productid, i.quantityavailable, RANK() OVER(PARTITION BY p.category ORDER BY i.quantityavailable DESC) as stock_rank, i.quantityavailable - LEAD(i.quantityavailable, 1) OVER(PARTITION BY p.category ORDER BY i.quantityavailable DESC) as stock_gap_to_next FROM products p JOIN inventory i ON p.productid = i.productid;"
  },
  {
    id: 'wf-ref-75',
    problemNumber: 75,
    title: 'Order Cadence Explorer',
    difficulty: 'Advanced',
    topic: 'LAG',
    objective: 'Rank Customers by Order Frequency and Analyze Average Time Gaps Between Purchases',
    question: 'Rank customers by total orders and calculate their average time between orders.',
    solution: "WITH Gaps AS (SELECT customerid, orderdate, orderdate - LAG(orderdate, 1) OVER(PARTITION BY customerid ORDER BY orderdate ASC) as gap FROM orders) SELECT customerid, AVG(gap) as avg_order_interval, RANK() OVER(ORDER BY COUNT(customerid) DESC) as order_frequency_rank FROM Gaps GROUP BY customerid;"
  },
  {
    id: 'wf-ref-76',
    problemNumber: 76,
    title: 'Unbroken Chains of Loyalty',
    difficulty: 'Advanced',
    topic: 'GAP AND ISLAND',
    objective: 'Find Customers with the Longest Consecutive Monthly Order Streaks and Analyze Engagement Durations',
    question: 'Amid the constellations of commerce, only a few customers blaze with streaks unbroken across the passing months.',
    solution: "WITH ActiveMonths AS (SELECT DISTINCT customerid, DATE_TRUNC('month', orderdate) as active_month FROM orders), RankedMonths AS (SELECT customerid, active_month, ROW_NUMBER() OVER(PARTITION BY customerid ORDER BY active_month ASC) as seq FROM ActiveMonths) SELECT customerid, COUNT(*) as consecutive_months_streak FROM RankedMonths GROUP BY customerid, active_month - seq * INTERVAL '1' MONTH;"
  },
  {
    id: 'wf-ref-77',
    problemNumber: 77,
    title: 'Deserts of Silence',
    difficulty: 'Intermediate',
    topic: 'LAG',
    objective: 'Find the Longest Gaps Between Customer Orders to Identify Periods of Inactivity',
    question: 'Xorthax wants to measure the barren stretches of time between a customer’s visits.',
    solution: "WITH OrderGaps AS (SELECT customerid, orderdate, orderdate - LAG(orderdate, 1) OVER(PARTITION BY customerid ORDER BY orderdate ASC) as inactivity_duration FROM orders) SELECT customerid, MAX(inactivity_duration) as longest_desert_of_silence FROM OrderGaps GROUP BY customerid;"
  },
  {
    id: 'wf-ref-78',
    problemNumber: 78,
    title: 'Constellations of Consistency',
    difficulty: 'Advanced',
    topic: 'GAP AND ISLAND',
    objective: 'Identify Suppliers with the Longest Consecutive Fulfillment Streaks and Analyze Reliability Patterns',
    question: 'The merchant looks to the skies for patterns, tracing the brightest suppliers who shone without interruption.',
    solution: "WITH SupplierFulfillments AS (SELECT DISTINCT p.supplierid, DATE_TRUNC('week', o.orderdate) as fulfillment_week FROM products p JOIN orderdetails od ON p.productid = od.productid JOIN orders o ON od.orderid = o.orderid), RankedFulfillments AS (SELECT supplierid, fulfillment_week, ROW_NUMBER() OVER(PARTITION BY supplierid ORDER BY fulfillment_week ASC) as seq FROM SupplierFulfillments) SELECT supplierid, COUNT(*) as continuous_fulfillment_weeks FROM RankedFulfillments GROUP BY supplierid, fulfillment_week - seq * INTERVAL '1' WEEK;"
  },
  {
    id: 'wf-ref-79',
    problemNumber: 79,
    title: 'The Waning Moon of Commerce',
    difficulty: 'Advanced',
    topic: 'GAP AND ISLAND',
    objective: 'Detect and Rank the Longest Consecutive Periods of Low Revenue to Analyze Business Slowdowns',
    question: 'Under certain moons, business dimmed, leaving Xorthax to endure the longest nights of quiet trade.',
    solution: "WITH DailyRevenue AS (SELECT DATE_TRUNC('day', orderdate) as day, SUM(totalamount) as daily_rev FROM orders GROUP BY day), LowDays AS (SELECT day, daily_rev, ROW_NUMBER() OVER(ORDER BY day ASC) as seq FROM DailyRevenue WHERE daily_rev < 1000) SELECT MIN(day) as start_day, MAX(day) as end_day, COUNT(*) as low_rev_streak_duration FROM LowDays GROUP BY day - seq * INTERVAL '1' DAY;"
  },
  {
    id: 'wf-ref-80',
    problemNumber: 80,
    title: 'The Merchant’s Marathon',
    difficulty: 'Advanced',
    topic: 'GAP AND ISLAND',
    objective: 'Identify Product Categories with the Longest Streaks of Consecutive Weeks of Strong Sales',
    question: 'Xorthax wants to know which categories endured the long run of commerce without faltering.',
    solution: "WITH WeeklyCategorySales AS (SELECT p.category, DATE_TRUNC('week', o.orderdate) as week, SUM(od.quantity) as sales_qty FROM products p JOIN orderdetails od ON p.productid = od.productid JOIN orders o ON od.orderid = o.orderid GROUP BY p.category, week), HighWeeks AS (SELECT *, ROW_NUMBER() OVER(PARTITION BY category ORDER BY week ASC) as seq FROM WeeklyCategorySales WHERE sales_qty > 100) SELECT category, COUNT(*) as high_sales_streak_weeks FROM HighWeeks GROUP BY category, week - seq * INTERVAL '1' WEEK;"
  },
  {
    id: 'wf-ref-81',
    problemNumber: 81,
    title: 'The Merchant’s Remaining Riches',
    difficulty: 'Advanced',
    topic: 'RUNNING TOTAL',
    objective: 'Measure Remaining Order Value Over Time with SQL Analytic Techniques',
    question: 'Track how much total revenue is left after each day in completed orders.',
    solution: "WITH TotalRev AS (SELECT SUM(totalamount) as grand_total FROM orders), DailyRev AS (SELECT DATE_TRUNC('day', orderdate) as day, SUM(totalamount) as daily_sum FROM orders GROUP BY day) SELECT d.day, d.daily_sum, t.grand_total - SUM(d.daily_sum) OVER(ORDER BY d.day ASC) as remaining_riches FROM DailyRev d CROSS JOIN TotalRev t;"
  },
  {
    id: 'wf-ref-82',
    problemNumber: 82,
    title: 'Three Moons of Revenue Flow',
    difficulty: 'Advanced',
    topic: 'ROLLING AVERAGE / ROLLING AGGREGATE',
    objective: 'Track Supplier Revenue Trends with a 3-Month Rolling Window',
    question: 'Tracking Supplier Revenue with a Rolling 3-Month Total.',
    solution: "WITH MonthlySupplierRev AS (SELECT p.supplierid, DATE_TRUNC('month', o.orderdate) as month, SUM(od.quantity * od.unitprice) as rev FROM products p JOIN orderdetails od ON p.productid = od.productid JOIN orders o ON od.orderid = o.orderid GROUP BY p.supplierid, month) SELECT supplierid, month, SUM(rev) OVER(PARTITION BY supplierid ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) as rolling_3_month_revenue FROM MonthlySupplierRev;"
  },
  {
    id: 'wf-ref-83',
    problemNumber: 83,
    title: 'Waves of Galactic Spending',
    difficulty: 'Advanced',
    topic: 'ROLLING AVERAGE / ROLLING AGGREGATE',
    objective: 'Analyze Customer Spending Momentum Across Monthly Tiers',
    question: 'Analyzing customer tiers to track rolling monthly purchase trends.',
    solution: "WITH MonthlyTierSpend AS (SELECT customerid, DATE_TRUNC('month', orderdate) as month, SUM(totalamount) as spend FROM orders GROUP BY customerid, month) SELECT *, AVG(spend) OVER(PARTITION BY customerid ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) as rolling_3_month_avg_spend FROM MonthlyTierSpend;"
  },
  {
    id: 'wf-ref-84',
    problemNumber: 84,
    title: 'Seven-Day Revenue Signal',
    difficulty: 'Intermediate',
    topic: 'ROLLING AVERAGE / ROLLING AGGREGATE',
    objective: 'Calculate a Seven-Day Moving Average of Daily Revenue',
    question: 'Smooth Xorthax\'s daily sales data with a moving average.',
    solution: "WITH DailyRevenue AS (SELECT DATE_TRUNC('day', orderdate) as day, SUM(totalamount) as daily_sum FROM orders GROUP BY day) SELECT day, daily_sum, AVG(daily_sum) OVER(ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) as seven_day_moving_avg FROM DailyRevenue;"
  },
  {
    id: 'wf-ref-85',
    problemNumber: 85,
    title: 'Month-to-Month Spending Drift',
    difficulty: 'Intermediate',
    topic: 'LAG',
    objective: 'Calculate Month-Over-Month Customer Spending Change',
    question: 'Track how each customer’s spending rises or falls across months.',
    solution: "WITH MonthlySpend AS (SELECT customerid, DATE_TRUNC('month', orderdate) as month, SUM(totalamount) as spend FROM orders GROUP BY customerid, month) SELECT customerid, month, spend, spend - LAG(spend, 1) OVER(PARTITION BY customerid ORDER BY month ASC) as spend_change_mom FROM MonthlySpend;"
  },
  {
    id: 'wf-ref-86',
    problemNumber: 86,
    title: 'Days Since the Last Visit',
    difficulty: 'Intermediate',
    topic: 'LAG',
    objective: 'Calculate Days Since Each Customer\'s Previous Order',
    question: 'Measure the gap between each customer\'s orders at Xorthax\'s trading post.',
    solution: "SELECT customerid, orderid, orderdate, orderdate - LAG(orderdate, 1) OVER(PARTITION BY customerid ORDER BY orderdate ASC) as days_since_last_order FROM orders;"
  },
  {
    id: 'wf-ref-87',
    problemNumber: 87,
    title: 'Each Order\'s Slice of the Galactic Treasury',
    difficulty: 'Intermediate',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Calculate Each Order\'s Percent of Total Revenue',
    question: 'Show how much every order contributes to total trading post revenue.',
    solution: "SELECT orderid, totalamount, totalamount * 100.0 / SUM(totalamount) OVER() as pct_of_galactic_revenue FROM orders;"
  },
  {
    id: 'wf-ref-88',
    problemNumber: 88,
    title: 'Customer Revenue Share',
    difficulty: 'Intermediate',
    topic: 'AGGREGATE WINDOW FUNCTIONS',
    objective: 'Calculate Each Order\'s Percent of Customer Revenue',
    question: 'Measure each order\'s share of a customer\'s total spending.',
    solution: "SELECT orderid, customerid, totalamount, totalamount * 100.0 / SUM(totalamount) OVER(PARTITION BY customerid) as customer_spend_share FROM orders;"
  },
  {
    id: 'wf-ref-89',
    problemNumber: 89,
    title: 'Restock Gap Tracker',
    difficulty: 'Intermediate',
    topic: 'LAG',
    objective: 'Calculate the Gap Between Restock Events',
    question: 'Measure the time between inventory restocks for each product.',
    solution: "SELECT inventoryid, productid, lastrestocked, lastrestocked - LAG(lastrestocked, 1) OVER(PARTITION BY productid ORDER BY lastrestocked ASC) as restock_interval FROM inventory;"
  }
];
