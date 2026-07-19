import { Question } from '../types';

export const QUESTIONS: Question[] = [
  // --- WINDOW FUNCTIONS ---
  {
    id: 'wf-1',
    title: 'Departmental Salary Rankings',
    category: 'window_functions',
    difficulty: 'Medium',
    xp: 150,
    description: 'Determine the salary ranking of each employee inside their respective departments, ensuring no gaps in rankings.',
    prompt: `Corporate leadership wants to review compensation structures. Write a query to find the salary ranking of every employee within their department. 

The output should include:
1. The employee's department ID (\`department_id\`)
2. The employee's name (\`name\`)
3. The employee's salary (\`salary\`)
4. The employee's rank within their department (\`salary_rank\`)

**Note**:
- Use \`DENSE_RANK()\` so that if multiple employees have the same salary, they receive the same rank, and the next rank is consecutive (no ranks are skipped).
- Sort the final result by \`department_id\` ascending, and then by \`salary\` descending to show the top earners first in each department.`,
    schema: ['employees'],
    initialQuery: `-- Write your SQL query here
SELECT 
  department_id, 
  name, 
  salary, 
  -- Enter window function here AS salary_rank
FROM employees
ORDER BY department_id ASC, salary DESC;`,
    solutionQuery: `SELECT 
  department_id, 
  name, 
  salary, 
  DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS salary_rank
FROM employees
ORDER BY department_id ASC, salary DESC;`,
    explanation: 'The `DENSE_RANK()` window function computes a rank for each row within an ordered partition of rows. The `PARTITION BY department_id` clause ensures the rankings restart for each department. The `ORDER BY salary DESC` defines the order of the ranking so that the highest salary receives a rank of 1. `DENSE_RANK()` differs from `RANK()` in that duplicate values do not cause the ranking numbers to skip values (e.g. 1, 2, 2, 3 instead of 1, 2, 2, 4).',
    hints: [
      'Use the DENSE_RANK() OVER () construct.',
      'Inside OVER(), specify PARTITION BY department_id to group by department.',
      'Inside OVER(), add ORDER BY salary DESC to rank from highest salary to lowest.'
    ],
    expectedTables: ['employees'],
    tags: ['LeetCode 178', 'Dense Rank', 'Partitioning']
  },
  {
    id: 'wf-2',
    title: 'Running Total of Sales',
    category: 'window_functions',
    difficulty: 'Medium',
    xp: 200,
    description: 'Calculate the cumulative running sales total for each geographic region ordered by transaction date.',
    prompt: `Analyze sales growth trends across different geographic regions. Write a query to compute the cumulative running sum of sales transactions over time for each region.

The output must contain:
1. The transaction ID (\`id\`)
2. The geographic region (\`region\`)
3. The transaction date (\`sale_date\`)
4. The transaction amount (\`amount\`)
5. The cumulative running total of sales (\`running_sales\`)

**Note**:
- The running sum must calculate the total sales in that region up to and including the current transaction date.
- Sort the final result set by \`region\` ascending, and then by \`sale_date\` ascending.`,
    schema: ['sales'],
    initialQuery: `-- Write your SQL query here
SELECT 
  id, 
  region, 
  sale_date, 
  amount,
  -- Enter window function here AS running_sales
FROM sales;`,
    solutionQuery: `SELECT 
  id, 
  region, 
  sale_date, 
  amount,
  SUM(amount) OVER (PARTITION BY region ORDER BY sale_date) AS running_sales
FROM sales
ORDER BY region ASC, sale_date ASC;`,
    explanation: 'By default, applying `SUM()` over an ordered partition (`OVER (PARTITION BY region ORDER BY sale_date)`) creates a rolling cumulative frame starting from the first row of the partition (`UNBOUNDED PRECEDING`) up to the current row. This computes a running total for each date chronologically within each region.',
    hints: [
      'You need the SUM(amount) aggregate function.',
      'Specify the OVER clause to turn it into a window function.',
      'Partition by region and order by sale_date inside the OVER clause.'
    ],
    expectedTables: ['sales'],
    tags: ['PracticeWindowFunctions 3', 'Running Total', 'Aggregates']
  },
  {
    id: 'wf-3',
    title: 'Prior and Succeeding Orders',
    category: 'window_functions',
    difficulty: 'Hard',
    xp: 250,
    description: 'Retrieve order histories paired with the immediately preceding and succeeding transaction amounts.',
    prompt: `Analyze customer spending behaviors. For every order placed, find the purchase amounts of that customer's immediately preceding and succeeding orders to evaluate order variance.

The result should include:
1. The customer's ID (\`customer_id\`)
2. The purchase date (\`order_date\`)
3. The order's transaction amount (\`total_amount\`)
4. The amount of their prior order (\`prior_amount\`)
5. The amount of their next order (\`next_amount\`)

**Note**:
- If there is no prior order (i.e. this is the customer's first purchase), \`prior_amount\` should be NULL.
- If there is no succeeding order (i.e. this is their most recent purchase), \`next_amount\` should be NULL.
- Sort the final result by \`customer_id\` ascending, and then by \`order_date\` ascending.`,
    schema: ['orders'],
    initialQuery: `-- Write your SQL query here
SELECT
  customer_id,
  order_date,
  total_amount,
  -- Get prior order amount as prior_amount
  -- Get next order amount as next_amount
FROM orders;`,
    solutionQuery: `SELECT
  customer_id,
  order_date,
  total_amount,
  LAG(total_amount, 1) OVER (PARTITION BY customer_id ORDER BY order_date) AS prior_amount,
  LEAD(total_amount, 1) OVER (PARTITION BY customer_id ORDER BY order_date) AS next_amount
FROM orders
ORDER BY customer_id ASC, order_date ASC;`,
    explanation: 'The `LAG(column, offset)` window function fetches data from a preceding row in the same partition. Conversely, the `LEAD(column, offset)` function fetches data from a succeeding row. By partitioning by `customer_id` and ordering by `order_date`, we isolate the chronological order sequence for each individual client.',
    hints: [
      'Use the LAG() function for prior_amount, specifying a offset of 1.',
      'Use the LEAD() function for next_amount, specifying a offset of 1.',
      'Both functions need OVER (PARTITION BY customer_id ORDER BY order_date).'
    ],
    expectedTables: ['orders'],
    tags: ['LeetCode 1708', 'Lag/Lead', 'Chronological Tracking']
  },

  // --- COMMON TABLE EXPRESSIONS (CTEs) ---
  {
    id: 'cte-1',
    title: 'High-Budget Departmental Averages',
    category: 'ctes',
    difficulty: 'Medium',
    xp: 150,
    description: 'Use CTEs to filter departments whose average salaries exceed the corporate-wide average salary.',
    prompt: `Corporate auditing needs to identify departments where average compensation exceeds the overall average company salary. 

Use CTEs to:
1. Calculate the overall average salary across the entire company (\`global_avg\`).
2. Calculate the average salary for each department (\`dept_avg\`).

Return the following:
- Department ID (\`id\`)
- Department Name (\`name\`)
- Department Average Salary (\`department_avg_salary\`)

Include only departments whose average salary is strictly greater than the global company average. Sort by \`department_avg_salary\` descending.`,
    schema: ['employees', 'departments'],
    initialQuery: `-- Write your SQL query here using WITH
WITH CompanyAverage AS (
  -- calculate company average
),
DeptAverage AS (
  -- calculate department average
)
-- Join CTEs and departments;`,
    solutionQuery: `WITH CompanyAverage AS (
  SELECT AVG(salary) AS global_avg FROM employees
),
DeptAverage AS (
  SELECT department_id, AVG(salary) AS dept_avg FROM employees GROUP BY department_id
)
SELECT 
  d.id, 
  d.name, 
  da.dept_avg AS department_avg_salary
FROM DeptAverage da
JOIN departments d ON da.department_id = d.id
JOIN CompanyAverage ca ON 1=1
WHERE da.dept_avg > ca.global_avg
ORDER BY department_avg_salary DESC;`,
    explanation: 'By wrapping the global average and department averages inside separate CTEs, we keep the query modular and readable. In the final query, we join `DeptAverage` with the physical `departments` table for names, and do a cross join (represented by `ON 1=1` or direct comma separation) to bring in the single-value `CompanyAverage` scalar to filter by.',
    hints: [
      'Create a CTE named CompanyAverage that returns a single column containing the average of all salaries.',
      'Create a second CTE DeptAverage that aggregates salaries grouped by department_id.',
      'In your outer query, join these two CTEs with the departments table and apply the filter condition where dept_avg > global_avg.'
    ],
    expectedTables: ['employees', 'departments'],
    tags: ['LeetCode 184', 'Chained CTEs', 'Aggregates Comparison']
  },
  {
    id: 'cte-2',
    title: 'High-Performance Sales Contributions',
    category: 'ctes',
    difficulty: 'Hard',
    xp: 250,
    description: 'Use chained CTEs to identify top-performing employees whose cumulative sales exceed 20% of their department budget.',
    prompt: `Analyze employee performance relative to company financial plans. We want to identify elite employees whose cumulative closed sales volume (\`total_sales\`) is greater than 20% of their entire department's corporate budget (\`budget\`).

Write a query using chained CTEs:
1. \`EmployeeSales\`: Sum up the total sales amount for each individual employee.
2. Outer Query: Join employees, departments, and the \`EmployeeSales\` CTE.

Return the columns:
- Employee ID (\`id\`)
- Employee Name (\`name\`)
- Department Name (\`dept_name\`)
- Individual Total Sales (\`total_sales\`)
- Department Budget (\`budget\`)

Only return rows where the employee's total sales are strictly greater than 20% of their department's budget. Sort by \`total_sales\` descending.`,
    schema: ['employees', 'departments', 'sales'],
    initialQuery: `-- Write your SQL query here
WITH EmployeeSales AS (
  -- Aggregate sales by employee
)
-- Main select joining tables;`,
    solutionQuery: `WITH EmployeeSales AS (
  SELECT employee_id, SUM(amount) AS total_sales 
  FROM sales 
  GROUP BY employee_id
)
SELECT 
  e.id, 
  e.name, 
  d.name AS dept_name, 
  es.total_sales, 
  d.budget
FROM employees e
JOIN EmployeeSales es ON e.id = es.employee_id
JOIN departments d ON e.department_id = d.id
WHERE es.total_sales > (d.budget * 0.20)
ORDER BY es.total_sales DESC;`,
    explanation: 'This solution showcases how to chain aggregates and combine them with base tables. The CTE `EmployeeSales` summarizes transactions on the granular employee-level. In the final query, we join this aggregate on the primary employee record, link to the department profile, and perform a mathematical comparison (`total_sales > budget * 0.20`) directly in the WHERE clause.',
    hints: [
      'In your CTE, group sales by employee_id and select SUM(amount).',
      'In the outer query, join employees to the CTE (on employee_id) and to departments (on department_id).',
      'Add a WHERE clause comparing the total sales to d.budget * 0.20.'
    ],
    expectedTables: ['employees', 'departments', 'sales'],
    tags: ['LeetCode 615', 'Subquery Factoring', 'Financial Budgeting']
  },

  // --- COMPLEX JOINS ---
  {
    id: 'join-1',
    title: 'Employees Earning More Than Managers',
    category: 'joins',
    difficulty: 'Easy',
    xp: 100,
    description: 'Perform a self-join on HR records to extract employees earning more than their direct managers.',
    prompt: `Identify cases of salary inversions where an employee earns a higher annual base salary than the manager they directly report to.

Write a query to extract:
1. The employee's name (\`employee_name\`)
2. The employee's salary (\`employee_salary\`)
3. Their manager's name (\`manager_name\`)
4. Their manager's salary (\`manager_salary\`)

**Note**:
- The manager's ID is stored in the employee's row in the \`manager_id\` column.
- Use a self-join to map the employee to their manager record in the same table.`,
    schema: ['employees'],
    initialQuery: `-- Write your SQL query here
SELECT 
  -- Columns
FROM employees e
-- Self join here;`,
    solutionQuery: `SELECT 
  e.name AS employee_name, 
  e.salary AS employee_salary, 
  m.name AS manager_name, 
  m.salary AS manager_salary
FROM employees e
JOIN employees m ON e.manager_id = m.id
WHERE e.salary > m.salary;`,
    explanation: "A self-join is a standard join in which a table is joined with itself. Here, we alias the first instance as `e` (for employee) and the second instance as `m` (for manager). The join condition `e.manager_id = m.id` matches each employee with their supervisor. From there, we filter where `e.salary > m.salary`.",
    hints: [
      'Join the employees table with itself.',
      'Use alias "e" for the employee, and "m" for the manager.',
      'The join key is e.manager_id = m.id.'
    ],
    expectedTables: ['employees'],
    tags: ['LeetCode 181', 'Self Join', 'Hierarchy']
  },
  {
    id: 'join-2',
    title: 'Marketing Touchpoint Conversions',
    category: 'joins',
    difficulty: 'Hard',
    xp: 250,
    description: 'Implement a non-equi join matching event timestamps to order dates to measure conversion speed.',
    prompt: `Analyze multi-channel conversion funnels. We want to find customers who visited the home page (\`page_url = '/home'\`) and subsequently placed a transaction order on the same day or shortly after.

Perform a join between website events and customer orders where:
1. The user visited the home page (\`page_url = '/home'\`).
2. The order occurred on or after the website visit date.
3. To simplify standard date operations in this engine, match orders where \`order_date\` is greater than or equal to the event date (represented as the first 10 characters of \`event_time\`).
4. To analyze a specific cohort, restrict your search to both events and orders occurring in February 2023 (where month is '02').

Return:
- Customer user ID (\`user_id\`)
- Website event timestamp (\`event_time\`)
- Order completion date (\`order_date\`)
- Order transaction total (\`total_amount\`)

Sort the final results by customer \`user_id\` ascending, and then by \`event_time\` ascending.`,
    schema: ['website_events', 'orders'],
    initialQuery: `-- Write your SQL query here
SELECT 
  -- Columns
FROM website_events w
-- Non-equi join on orders;`,
    solutionQuery: `SELECT 
  w.user_id, 
  w.event_time, 
  o.order_date, 
  o.total_amount
FROM website_events w
JOIN orders o ON w.user_id = o.customer_id
WHERE w.page_url = '/home'
  AND o.order_date >= SUBSTR(w.event_time, 1, 10)
  AND SUBSTR(o.order_date, 6, 2) = '02'
  AND SUBSTR(w.event_time, 6, 2) = '02'
ORDER BY w.user_id ASC, w.event_time ASC;`,
    explanation: "This query illustrates a non-equi join, where records are joined based on inequalities (`>=` and date math) rather than a simple equality. We join web events and orders on user ID, and then filter events where the page was the home page, the order date was after or on the event date, and both actions occurred during February ('02'). This allows us to track post-visit conversion streams.",
    hints: [
      'Join website_events with orders on user_id = customer_id.',
      'Filter for w.page_url = \'/home\'.',
      'Match order dates that are greater than or equal to the first 10 characters of event_time: o.order_date >= SUBSTR(w.event_time, 1, 10).',
      'Use SUBSTR(column, 6, 2) = \'02\' to isolate February activities.'
    ],
    expectedTables: ['website_events', 'orders'],
    tags: ['LeetCode 1225', 'Non-Equi Join', 'Cohort Analysis']
  },
  {
    id: 'join-3',
    title: 'Inactive Sales Segments (Anti-Join)',
    category: 'joins',
    difficulty: 'Medium',
    xp: 150,
    description: 'Find departments with zero logged sales transactions using an anti-join pattern.',
    prompt: `Corporate auditing wants to identify departments that are not generating any commercial sales volume. 

Write a query to find all departments that have zero logged transactions. Use a LEFT JOIN anti-join pattern (where you join and filter out matches where the joined sales id is NULL).

Return:
- Department ID (\`id\`)
- Department Name (\`name\`)
- Department Location (\`location\`)

Sort by department \`id\` ascending.`,
    schema: ['departments', 'employees', 'sales'],
    initialQuery: `-- Write your SQL query here
SELECT 
  -- Columns
FROM departments d
-- Left join and filter;`,
    solutionQuery: `SELECT 
  d.id, 
  d.name, 
  d.location
FROM departments d
LEFT JOIN employees e ON d.id = e.department_id
LEFT JOIN sales s ON e.id = s.employee_id
WHERE s.id IS NULL
ORDER BY d.id ASC;`,
    explanation: "An anti-join identifies rows in one table that do not have matching rows in another. By performing consecutive `LEFT JOIN`s from `departments` to `employees` and then to `sales`, we preserve all department rows. The filter `WHERE s.id IS NULL` then keeps only the rows where no matching sales records were found.",
    hints: [
      'You must LEFT JOIN departments to employees (on d.id = e.department_id).',
      'LEFT JOIN the resulting employees to sales (on e.id = s.employee_id).',
      'In the WHERE clause, filter for s.id IS NULL to exclude any departments that had sales.'
    ],
    expectedTables: ['departments', 'employees', 'sales'],
    tags: ['LeetCode 607', 'Anti-Join', 'Left Join Null Checks']
  },

  // --- QUERY OPTIMIZATION ---
  {
    id: 'opt-1',
    title: 'Optimizing Correlated Subqueries',
    category: 'optimization',
    difficulty: 'Medium',
    xp: 150,
    description: 'Optimize a query that computes individual salaries with departmental averages by avoiding subqueries.',
    prompt: `An unoptimized corporate report runs a correlated subquery in the SELECT clause to fetch departmental average salaries:
\`\`\`sql
SELECT name, department_id, salary, 
  (SELECT AVG(salary) FROM employees e2 WHERE e2.department_id = e1.department_id) AS department_avg
FROM employees e1;
\`\`\`
This query triggers an *O(N²)* operation since the subquery must re-scan the table once for every single employee row.

**Your task**: Rewrite and optimize this query to run in *O(N)* time using a single window aggregate function instead of a subquery. 

Return:
- Employee Name (\`name\`)
- Department ID (\`department_id\`)
- Employee Salary (\`salary\`)
- Department Average Salary (\`department_avg\`)

Sort the final output by \`department_id\` ascending, and then by employee \`salary\` descending.`,
    schema: ['employees'],
    initialQuery: `-- Optimize this by replacing the subquery with a window function
SELECT 
  name, 
  department_id, 
  salary, 
  -- Optimized average calculation AS department_avg
FROM employees;`,
    solutionQuery: `SELECT 
  name, 
  department_id, 
  salary, 
  AVG(salary) OVER (PARTITION BY department_id) AS department_avg
FROM employees
ORDER BY department_id ASC, salary DESC;`,
    explanation: "Correlated subqueries in SELECT lists are a common query anti-pattern because they execute for every matching row, causing massive logical reads. Replacing this with a window function `AVG(salary) OVER (PARTITION BY department_id)` calculates the department averages in a single scan of the table (or index scan), reducing time complexity dramatically.",
    hints: [
      'Remove the nested SELECT clause.',
      'Instead, use the AVG(salary) aggregate function and apply the OVER clause.',
      'Partition the OVER clause by department_id to isolate averages for each division.'
    ],
    expectedTables: ['employees'],
    tags: ['Query Tuning', 'Anti-Patterns', 'Window Aggregates']
  },
  {
    id: 'opt-2',
    title: 'De-duplicating High-Volume Activity Logs',
    category: 'optimization',
    difficulty: 'Hard',
    xp: 200,
    description: 'Optimize user session tracking by extracting only the first action of each customer using ROW_NUMBER().',
    prompt: `The website team logs millions of traffic telemetry events in \`website_events\`. To generate a clean summary report, we need to extract only the **very first event** (earliest chronological action) for every unique user.

An unoptimized query might use complex nested subqueries with min-dates, causing slow self-joins.
Optimize this using a Common Table Expression (CTE) combined with the \`ROW_NUMBER()\` window function to assign an index to each user's event chronology, then select only the first index.

The output must contain:
1. User ID (\`user_id\`)
2. Event Time (\`event_time\`)
3. Event Type (\`event_type\`)
4. Page URL (\`page_url\`)

Sort the final result set by \`user_id\` ascending.`,
    schema: ['website_events'],
    initialQuery: `-- Use a CTE with ROW_NUMBER() to optimize user event de-duplication
WITH RankedEvents AS (
  SELECT 
    user_id, 
    event_time, 
    event_type, 
    page_url,
    -- Calculate rank index as rn
  FROM website_events
)
-- Select the first record;`,
    solutionQuery: `WITH RankedEvents AS (
  SELECT 
    user_id, 
    event_time, 
    event_type, 
    page_url,
    ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_time ASC) AS rn
  FROM website_events
)
SELECT 
  user_id, 
  event_time, 
  event_type, 
  page_url
FROM RankedEvents
WHERE rn = 1
ORDER BY user_id ASC;`,
    explanation: "Deduplicating high-volume events using `ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_time ASC)` assigns a sequential integer to rows starting at 1. Since it operates in a single pass of sorted data, filtering by `rn = 1` in the outer query is highly performant and avoids multiple table scans or temporary self-join tables.",
    hints: [
      'In the CTE, add ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_time ASC) as rn.',
      'In the outer SELECT, query the CTE and filter for rows WHERE rn = 1.',
      'Sort the outer query by user_id.'
    ],
    expectedTables: ['website_events'],
    tags: ['LeetCode 511', 'Deduplication', 'CTE Optimization']
  },
  {
    id: 'opt-3',
    title: 'Advanced Gaps & Islands: Purchasing Streaks',
    category: 'joins',
    difficulty: 'Hard',
    xp: 300,
    description: 'Solve the classical Gaps & Islands problem to identify contiguous customer purchasing sequences.',
    prompt: `Analyze purchase velocity patterns. We want to identify consecutive purchase sequences for customers.

In our database, customer \`101\` (Vince McMahon) placed multiple orders on different dates. We want to group contiguous sequences of orders together.
Write a query to calculate order sequence groups for each customer. 

Using the standard "Difference of Row Numbers" method:
1. Compute the row number of each order per customer ordered by date (\`rn_customer\`).
2. Compute the overall row number of each order ordered by date (\`rn_overall\`).
3. Subtract \`rn_customer\` from \`rn_overall\` to establish a group identifier (\`streak_group\`). When the orders are contiguous or when sequential trends occur, the difference is constant!

Extract:
- Customer ID (\`customer_id\`)
- Order Date (\`order_date\`)
- Total Amount (\`total_amount\`)
- Streak Group Identifier (\`streak_group\`)

Sort by \`customer_id\` ascending and then by \`order_date\` ascending.`,
    schema: ['orders'],
    initialQuery: `-- Let's calculate streak_group by subtracting row numbers
SELECT
  customer_id,
  order_date,
  total_amount,
  -- Calculate streak_group
FROM orders;`,
    solutionQuery: `SELECT
  customer_id,
  order_date,
  total_amount,
  (ROW_NUMBER() OVER (ORDER BY order_date) - ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date)) AS streak_group
FROM orders
ORDER BY customer_id ASC, order_date ASC;`,
    explanation: "The 'Gaps and Islands' problem is a classical SQL challenge. The 'Difference of Row Numbers' technique works because within a continuous sequence of entries, both row numbers increment by 1, so their difference remains constant. If a gap occurs, the values diverge, creating a new 'island' group ID. This is a crucial concept for seniors with 4.5+ years of experience.",
    hints: [
      'Use ROW_NUMBER() OVER (ORDER BY order_date) to get the overall rank.',
      'Subtract ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date) from it.',
      'Alias the subtraction calculation as streak_group.'
    ],
    expectedTables: ['orders'],
    tags: ['LeetCode 1225', 'Gaps & Islands', 'Advanced Sequencings']
  }
];
