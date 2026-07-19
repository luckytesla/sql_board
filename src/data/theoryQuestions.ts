export interface TheoryQuestion {
  id: string;
  topic: 'General SQL' | 'Indexing & Optimization' | 'Transactions & Locks' | 'MySQL' | 'Oracle & PL/SQL' | 'Forms & Reports';
  question: string;
  answer: string;
}

export const THEORY_QUESTIONS: TheoryQuestion[] = [
  // ==========================================
  // --- GENERAL SQL & DATABASE BASICS ---
  // ==========================================
  {
    id: 't-1',
    topic: 'General SQL',
    question: 'Write a SQL query to get the second highest salary among all employees.',
    answer: 'There are multiple ways to retrieve the second highest salary:\n\n**Option 1 (Using Subquery with NOT IN):**\n```sql\nSELECT MAX(Salary) \nFROM Employee \nWHERE Salary NOT IN (SELECT MAX(Salary) FROM Employee);\n```\n\n**Option 2 (Using Subquery with unequal comparison):**\n```sql\nSELECT MAX(Salary) \nFROM Employee \nWHERE Salary <> (SELECT MAX(Salary) FROM Employee);\n```\n\n**Option 3 (Using ROW_NUMBER() or DENSE_RANK() in Oracle/PostgreSQL):**\n```sql\nSELECT Salary FROM (\n  SELECT Salary, DENSE_RANK() OVER (ORDER BY Salary DESC) as rnk \n  FROM Employee\n) WHERE rnk = 2;\n```'
  },
  {
    id: 't-2',
    topic: 'General SQL',
    question: 'How can we retrieve alternate records (even or odd rows) from a table?',
    answer: 'We can use the `rownum` pseudo-column (in Oracle) or `ROW_NUMBER()` function and apply the `MOD` (modulo) function on it.\n\n**To get EVEN number records:**\n```sql\nSELECT * FROM (\n  SELECT rownum as rnum, ID, Name \n  FROM Employee\n) WHERE MOD(rnum, 2) = 0;\n```\n\n**To get ODD number records:**\n```sql\nSELECT * FROM (\n  SELECT rownum as rnum, ID, Name \n  FROM Employee\n) WHERE MOD(rnum, 2) = 1;\n```'
  },
  {
    id: 't-3',
    topic: 'General SQL',
    question: 'Write a SQL query to find the maximum salary and department name from each department, including those without employees.',
    answer: 'To ensure departments without any employees are also listed, we perform a `LEFT OUTER JOIN` (or `RIGHT OUTER JOIN` depending on table order) and group by the department name:\n\n```sql\nSELECT \n  d.DeptName, \n  MAX(e.Salary) AS MaxSalary \nFROM Department d \nLEFT OUTER JOIN Employee e ON e.DeptId = d.ID \nGROUP BY d.DeptName;\n```'
  },
  {
    id: 't-4',
    topic: 'General SQL',
    question: 'Write a SQL query to find records in table A that are not in table B without using the NOT IN operator.',
    answer: 'You can use set operators like `EXCEPT` or `MINUS`, a `LEFT JOIN` looking for `NULL`, or the `NOT EXISTS` operator:\n\n**Option 1 (Using EXCEPT / MINUS):**\n```sql\nSELECT * FROM Table_A \nEXCEPT \nSELECT * FROM Table_B;\n```\n\n**Option 2 (Using LEFT JOIN):**\n```sql\nSELECT a.* \nFROM Table_A a \nLEFT JOIN Table_B b ON a.id = b.id \nWHERE b.id IS NULL;\n```\n\n**Option 3 (Using NOT EXISTS):**\n```sql\nSELECT * \nFROM Table_A a \nWHERE NOT EXISTS (\n  SELECT 1 FROM Table_B b WHERE a.id = b.id\n);\n```'
  },
  {
    id: 't-5',
    topic: 'General SQL',
    question: 'What is the result of the query: SELECT CASE WHEN null = null THEN "True" ELSE "False" END;',
    answer: 'The result of this query is **False**.\n\nIn SQL, `NULL` represents an unknown/missing value. Therefore, comparing `NULL` with any value (even itself) using standard comparison operators like `=` evaluates to `UNKNOWN` (not true), which falls to the `ELSE` block.\n\nTo check if a value is null, you must use the `IS NULL` operator:\n```sql\nSELECT CASE WHEN null IS NULL THEN \'True\' ELSE \'False\' END;\n-- This correctly outputs \'True\'\n```'
  },
  {
    id: 't-6',
    topic: 'General SQL',
    question: 'Write a SQL query to find employees that have the same name and email.',
    answer: 'To locate duplicate records across multiple columns, group by those columns and use the `HAVING` clause to filter for groups with a record count greater than 1:\n\n```sql\nSELECT name, email, COUNT(*) \nFROM Employee \nGROUP BY name, email \nHAVING COUNT(*) > 1;\n```'
  },
  {
    id: 't-7',
    topic: 'General SQL',
    question: 'What is a pseudo-column? Give common examples.',
    answer: 'A **pseudocolumn** behaves like a regular table column but is not physically stored in the table. You can select from a pseudocolumn, but you cannot perform write operations (insert, update, delete) on it. It acts like a built-in parameterless function.\n\n**Common examples in Oracle:**\n- `ROWID`: Represents the unique physical disk address of a row.\n- `ROWNUM`: Assigns a sequential number indicating the order in which a row was retrieved from a query.\n- `NEXTVAL` and `CURRVAL`: Used with sequences to retrieve unique auto-incrementing numbers.'
  },
  {
    id: 't-8',
    topic: 'General SQL',
    question: 'What is the difference between DELETE and TRUNCATE in SQL?',
    answer: 'Here are the key differences:\n\n1. **Category:** `DELETE` is a Data Manipulation Language (DML) command; `TRUNCATE` is a Data Definition Language (DDL) command.\n2. **Performance:** `DELETE` logs the deletion of each individual row (slower); `TRUNCATE` logs the deallocation of entire data pages (much faster).\n3. **Filtering:** `DELETE` supports a `WHERE` clause to remove specific rows; `TRUNCATE` unconditionally removes all rows from the table.\n4. **Triggers:** `DELETE` fires any associated `DELETE` triggers; `TRUNCATE` does not fire any triggers.\n5. **Rollback:** `DELETE` can always be rolled back if run within a transaction. In many engines, `TRUNCATE` cannot be rolled back easily (though SQL Server supports rolling it back if enclosed in an active transaction).'
  },
  {
    id: 't-9',
    topic: 'General SQL',
    question: 'What is the difference between a Primary Key and a Unique Key?',
    answer: 'Both enforce data uniqueness, but they have major differences:\n\n1. **Quantity:** A table can have only **one** Primary Key, but **multiple** Unique Keys.\n2. **NULL Values:** Primary Key columns strictly disallow `NULL` values. Unique Key columns typically allow one (or sometimes more, depending on the DBMS) `NULL` values.\n3. **Index Type:** By default, a Primary Key automatically creates a **Clustered Index** on the column. A Unique Key automatically creates a **Non-Clustered Index** by default.'
  },
  {
    id: 't-10',
    topic: 'General SQL',
    question: 'What is the difference between Inner Join and Outer Join?',
    answer: 'Joins combine columns from multiple tables based on matching values:\n\n- **INNER JOIN:** Returns only the matching rows that satisfy the join condition in both tables (intersection). Unmatched rows are completely excluded.\n- **OUTER JOIN (LEFT, RIGHT, FULL):** Returns the matched rows plus unmatched rows from one or both tables. When rows have no matches on the opposite side, the missing columns are populated with `NULL` (union).'
  },
  {
    id: 't-11',
    topic: 'General SQL',
    question: 'What is the difference between a WHERE clause and a HAVING clause?',
    answer: 'They apply filters at different stages of query execution:\n\n- **WHERE:** Filters individual rows *before* any grouping or aggregate functions are evaluated. It cannot contain aggregate functions (e.g. `WHERE SUM(sales) > 100` is invalid).\n- **HAVING:** Filters the resulting groups *after* the `GROUP BY` clause has been executed. It is specifically designed to work with aggregate calculations (e.g. `HAVING COUNT(*) > 5`).'
  },
  {
    id: 't-12',
    topic: 'General SQL',
    question: 'Explain Database Normalization and its normal forms.',
    answer: 'Normalization is the process of database schema design to minimize data redundancy and avoid anomalies (insert, update, delete anomalies):\n\n- **1NF (First Normal Form):** Columns must contain atomic (indivisible) values, and there must be no repeating groups or duplicate rows.\n- **2NF (Second Normal Form):** Must satisfy 1NF, and all non-key columns must be fully functionally dependent on the entire primary key (eliminates partial dependencies on composite keys).\n- **3NF (Third Normal Form):** Must satisfy 2NF, and no non-key column can be transitively dependent on another non-key column (eliminates dependencies on non-key columns).\n- **BCNF (Boyce-Codd Normal Form):** A stronger version of 3NF where every determinant in the table must be a candidate key.'
  },
  {
    id: 't-13',
    topic: 'General SQL',
    question: 'How do you retrieve alternate records (odd vs even row numbers) from a table?',
    answer: 'You can use the `MOD` function in combination with row numbering:\n\n**To get Even numbers:**\n```sql\nSELECT * FROM (\n  SELECT ROWNUM as rnum, studentId \n  FROM student\n) WHERE MOD(rnum, 2) = 0;\n```\n\n**To get Odd numbers:**\n```sql\nSELECT * FROM (\n  SELECT ROWNUM as rnum, studentId \n  FROM student\n) WHERE MOD(rnum, 2) = 1;\n```'
  },
  {
    id: 't-14',
    topic: 'General SQL',
    question: 'Write a SQL query to check if a table has duplicate rows, and how would you delete them?',
    answer: 'To find duplicate rows in a table (e.g. `emp`), we can group by columns and use rowids to delete them.\n\n**To fetch unique rows:**\n```sql\nSELECT * FROM emp a \nWHERE rowid = (SELECT MAX(rowid) FROM emp b WHERE a.empno = b.empno);\n```\n\n**To delete duplicate rows:**\n```sql\nDELETE FROM emp a \nWHERE rowid != (SELECT MAX(rowid) FROM emp b WHERE a.empno = b.empno);\n```'
  },
  {
    id: 't-15',
    topic: 'General SQL',
    question: 'If you have a composite index on three columns, and you only provide values for two columns in the WHERE clause, will the index still be used?',
    answer: 'Yes, the index will be used **provided that the columns specified in the WHERE clause form a leading prefix of the composite index** (i.e. they include the leftmost column of the index definition).\n\nIf the index is defined on `(ColA, ColB, ColC)`, a query filtering on `ColA` and `ColB` will utilize the index. A query filtering on `ColB` and `ColC` (omitting `ColA`) will generally not use the index (or will perform an index scan instead of an efficient index seek) because the leading column is missing.'
  },
  {
    id: 't-16',
    topic: 'General SQL',
    question: 'How do you find all employees who are also managers?',
    answer: 'You can use a self-join to compare the manager ID column with the employee ID column in the same table:\n\n```sql\nSELECT DISTINCT m.EmpName \nFROM Employee e \nJOIN Employee m ON e.ManagerID = m.EmpID;\n```'
  },

  // ==========================================
  // --- INDEXING & OPTIMIZATION ---
  // ==========================================
  {
    id: 't-17',
    topic: 'Indexing & Optimization',
    question: 'What is the difference between a Clustered Index and a Non-Clustered Index?',
    answer: 'Here is the difference between the two:\n\n- **Clustered Index:** The index physically orders and stores the actual data rows of the table on disk based on the index key. Because rows can only be physically stored in one sequence, a table can have only **one** Clustered Index.\n- **Non-Clustered Index:** The data rows are stored in their own unsorted structure, and the index is stored as a completely separate structure (a B-tree) containing index keys and pointers (row locators / rowids) to the actual data rows. A table can have **multiple** Non-Clustered Indexes.'
  },
  {
    id: 't-18',
    topic: 'Indexing & Optimization',
    question: 'What are the main steps to diagnose and improve the performance of a slow SQL query?',
    answer: 'Follow this systematic approach:\n\n1. **Check Execution Plan:** Use `EXPLAIN` or `EXPLAIN ANALYZE` (or SQL Server\'s Graphical Execution Plan) to see if the optimizer is performing full table scans, index scans, or sorting in temp files.\n2. **Verify Indexing:** Ensure columns used in `JOIN`, `WHERE`, `ORDER BY`, and `GROUP BY` clauses are indexed. Consider a *covering index* to satisfy the entire query from the index tree without lookup tables.\n3. **Optimize Joins & Subqueries:** Avoid subqueries in loops. Rewrite correlated subqueries as joins or CTEs when appropriate.\n4. **Avoid Select *:** Query only the specific columns needed, reducing I/O and network payload.\n5. **Check Statistics:** Ensure database statistics are up to date so the query optimizer makes correct decisions.'
  },
  {
    id: 't-19',
    topic: 'Indexing & Optimization',
    question: 'What are the reasons and trade-offs of Denormalizing a database?',
    answer: 'Denormalization deliberately introduces redundancy into a database by combining tables or adding pre-calculated attributes.\n\n- **Pros:** Greatly improves read query performance by avoiding expensive complex joins on highly normalized tables.\n- **Cons:** Increases disk storage, slows down write operations (`INSERT`, `UPDATE`, `DELETE`) because redundant data must be modified in multiple places, and increases the risk of data inconsistency.'
  },
  {
    id: 't-20',
    topic: 'Indexing & Optimization',
    question: 'How do you analyze index fragmentation, and what does the UPDATE_STATISTICS command do?',
    answer: 'With tools like `DBCC SHOWCONTIG` or querying dynamic management views, we inspect fragmentation percentages. If fragmentation is high, indices can be rebuilt (`REBUILD`) or reorganized (`REORGANIZE`).\n\n`UPDATE_STATISTICS` recalculates database statistics for index columns. Query optimizers use statistics to estimate the cost of different access paths. If statistics go out of date (e.g., after loading millions of rows), the optimizer might choose slow table scans instead of fast index seeks. Recalculating statistics ensures optimal query plans.'
  },
  {
    id: 't-21',
    topic: 'Indexing & Optimization',
    question: 'What is a covering index and how does it improve query speed?',
    answer: 'A **covering index** is a non-clustered index that contains (or includes) all the columns referenced in a particular SELECT query (including columns in SELECT, WHERE, JOIN, and GROUP BY clauses).\n\nWhen a query uses a covering index, the database engine can retrieve all the requested data directly from the index B-tree itself without having to perform a costly "key lookup" or "bookmark lookup" to read the actual data pages of the table, dramatically reducing disk I/O.'
  },

  // ==========================================
  // --- TRANSACTIONS & LOCKS ---
  // ==========================================
  {
    id: 't-22',
    topic: 'Transactions & Locks',
    question: 'Explain the ACID properties of a database transaction.',
    answer: 'ACID is a set of properties that guarantee database transactions are processed reliably:\n\n1. **Atomicity (All-or-Nothing):** Guarantees that all operations inside the transaction complete successfully, or they are all completely rolled back. No partial transaction states can exist.\n2. **Consistency:** Ensures that a transaction can only bring the database from one valid state to another, maintaining all integrity constraints and business rules.\n3. **Isolation (Concurrency Control):** Dictates how and when changes made by one transaction are visible to other concurrent transactions. It prevents transactions from writing over each other\'s unfinished changes.\n4. **Durability:** Guarantees that once a transaction has been committed, its changes are written to permanent storage (e.g. disk) and will persist even in the event of a power loss or system crash.'
  },
  {
    id: 't-23',
    topic: 'Transactions & Locks',
    question: 'What are the different Transaction Isolation Levels, and what concurrency anomalies do they prevent?',
    answer: 'There are four standard SQL isolation levels, in order of increasing isolation:\n\n1. **Read Uncommitted:** No locks are respected. Permissive and fast, but suffers from **Dirty Reads** (reading uncommitted, temporary data that might be rolled back later).\n2. **Read Committed:** Prevents Dirty Reads. A transaction can only read data that has been fully committed. However, it is vulnerable to **Non-Repeatable Reads** (reading the same row twice inside a transaction and getting different values because another transaction modified it in the meantime).\n3. **Repeatable Read:** Prevents Dirty and Non-Repeatable reads by locking read rows. However, it can suffer from **Phantom Reads** (where a query inside a transaction returns new "phantom" rows because another transaction inserted rows that match the query filter).\n4. **Serializable:** The strictest isolation level. It places range locks on rows, completely preventing phantoms, dirty reads, and non-repeatable reads. It acts as if transactions are executed sequentially.'
  },
  {
    id: 't-24',
    topic: 'Transactions & Locks',
    question: 'What is a Deadlock, and how do database engines handle or prevent it?',
    answer: 'A **deadlock** is a circular block scenario where Transaction A holds a lock on Resource 1 and wants a lock on Resource 2, while Transaction B holds a lock on Resource 2 and wants a lock on Resource 1. Neither can proceed, creating an infinite wait.\n\n**Handling & Prevention:**\n- **Detection:** Database engines run background threads that detect circular lock dependencies. When found, the engine terminates one transaction (the "deadlock victim"), rolls it back to release its locks, and allows the other transaction to finish.\n- **Prevention:** Design client applications to lock tables/resources in the exact same chronological sequence, keep transactions short, and use optimistic concurrency models when appropriate.'
  },
  {
    id: 't-25',
    topic: 'Transactions & Locks',
    question: 'What is Lock Escalation, and why does it occur?',
    answer: 'Lock escalation is the process of converting many fine-grained locks (such as row locks or page locks) into fewer, coarse-grained locks (such as a full table lock).\n\nBecause every individual lock is a memory structure that consumes RAM on the database server, having too many active locks can exhaust server resources. When a single transaction acquires a large number of row locks (e.g. over 5,000 in SQL Server), the engine automatically escalates them to a single table lock to free up memory, which increases system stability but lowers overall concurrency.'
  },
  {
    id: 't-26',
    topic: 'Transactions & Locks',
    question: 'What is the difference between a shared lock (S) and an exclusive lock (X)?',
    answer: 'They enforce read vs write concurrency rules:\n\n- **Shared Lock (S):** Acquired during read operations (e.g., `SELECT`). Multiple transactions can simultaneously hold shared locks on the same row/page, allowing concurrent reads. No transaction can modify the data until all shared locks are released.\n- **Exclusive Lock (X):** Acquired during write operations (e.g., `INSERT`, `UPDATE`, `DELETE`). Only one transaction can hold an exclusive lock on a resource. It blocks all other transactions from both reading (unless using Read Uncommitted) and writing to that resource.'
  },

  // ==========================================
  // --- MYSQL SPECIFICS ---
  // ==========================================
  {
    id: 't-27',
    topic: 'MySQL',
    question: 'What is the "i_am_a_dummy" / "safe_updates" flag in MySQL, and how does it protect databases?',
    answer: 'The `i_am_a_dummy` (or `--safe-updates`) is a command-line flag in the MySQL client.\n\nWhen enabled, MySQL prevents users from running `UPDATE` or `DELETE` statements that do not specify a `WHERE` clause or a `LIMIT` clause. This protects databases from catastrophic user typos like `DELETE FROM customers;`, which would otherwise delete all rows in the table. If a user tries to execute a query without a key filter, the server rejects it with an error.'
  },
  {
    id: 't-28',
    topic: 'MySQL',
    question: 'Compare the MyISAM and InnoDB storage engines in MySQL.',
    answer: 'These are the two main storage engines in MySQL:\n\n- **InnoDB (Default):** Supports **transactions** (ACID compliant), **row-level locking** (high concurrency), **foreign key constraints**, and automatic crash recovery via write-ahead logging. It is heavier on disk space and memory.\n- **MyISAM:** Does not support transactions or foreign keys. It uses **table-level locking** (slower write concurrency). However, it has a very compact disk footprint, is highly optimized for fast read-heavy operations, and historically supported full-text indexes before InnoDB did.'
  },
  {
    id: 't-29',
    topic: 'MySQL',
    question: 'What is a Heap table in MySQL, and what are its constraints?',
    answer: 'A **Heap table** (or `MEMORY` storage engine) is a table whose data is stored entirely in the server\'s RAM. It provides exceptionally fast read/write access.\n\n**Constraints:**\n- **Volatility:** If the database server restarts or crashes, all the data inside the Heap table is permanently lost (though the table structure remains).\n- **Data Types:** Cannot store large object columns like `BLOB` or `TEXT`.\n- **No Auto-Increment:** Historically, heap tables do not support the `AUTO_INCREMENT` column attribute.'
  },
  {
    id: 't-30',
    topic: 'MySQL',
    question: 'What is the difference between the CHAR and VARCHAR datatypes in MySQL?',
    answer: 'Here is how they store and manage string values:\n\n- **CHAR:** Stores fixed-length character strings. If you define `CHAR(50)` and insert "SQL", MySQL pads it with trailing spaces to use all 50 characters of storage. It is faster to retrieve because row offsets are constant.\n- **VARCHAR:** Stores variable-length character strings. If you define `VARCHAR(50)` and insert "SQL", it uses only 3 bytes of data plus a 1-byte length prefix. It saves significant memory on variable text, but introduces slight overhead during dynamic offset calculation.'
  },
  {
    id: 't-31',
    topic: 'MySQL',
    question: 'How does MySQL handle automatic updates for TIMESTAMP columns?',
    answer: 'You can configure TIMESTAMP columns to automatically record creation and update times:\n\n```sql\nCREATE TABLE articles (\n  id INT PRIMARY KEY,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP\n);\n```\n`DEFAULT CURRENT_TIMESTAMP` sets the value on insertions, and `ON UPDATE CURRENT_TIMESTAMP` automatically refreshes the column to the current time whenever any other column in that row is modified.'
  },

  // ==========================================
  // --- ORACLE & PL/SQL SPECIFICS ---
  // ==========================================
  {
    id: 't-32',
    topic: 'Oracle & PL/SQL',
    question: 'What is a Synonym in Oracle, and what are its use cases?',
    answer: 'A **synonym** is an alias or alternative name for a schema object (such as a table, view, sequence, or procedure) in Oracle.\n\n**Use Cases:**\n1. **Security & Abstraction:** It hides the real name and owner schema of the physical database object.\n2. **Location Transparency:** If an object is moved from a local database to a remote server using a Database Link, a synonym can be created with the same name. Client applications can continue querying the synonym without modifying any application code.\n3. **Simplification:** It avoids the need to prefix object names with the owner schema (e.g. querying `SELECT * FROM employees` instead of `SELECT * FROM hr_schema.employees`).'
  },
  {
    id: 't-33',
    topic: 'Oracle & PL/SQL',
    question: 'What is the SGA (System Global Area) and PGA (Program Global Area) in Oracle?',
    answer: 'These are the core memory components of an Oracle database instance:\n\n- **SGA (System Global Area):** A shared memory region allocated when the Oracle instance starts up. It is shared by all background processes and user connections. It holds database buffers (cached table blocks), shared pools (parsed SQL statements and execution plans), and redo log buffers.\n- **PGA (Program Global Area):** A private memory region allocated for each individual server process when a user connects. It is not shared. It stores session variables, sorting spaces, and SQL work areas for that specific user connection.'
  },
  {
    id: 't-34',
    topic: 'Oracle & PL/SQL',
    question: 'What is a Two-Phase Commit (2PC) in distributed databases?',
    answer: 'Two-Phase Commit is a protocol that ensures a transaction spanning multiple physical databases (nodes) commits on all nodes or rolls back on all nodes, preserving global consistency.\n\n1. **Prepare Phase:** The coordinator node asks all participant databases if they are ready to commit their work. Each participant writes its changes to its transaction logs and responds with a "yes" (prepared) or "no".\n2. **Commit Phase:** If all participants vote "yes", the coordinator broadcasts a command to commit. All participants write the final commit record. If any participant voted "no" (or failed to respond), the coordinator broadcasts a rollback command, and all participants undo their changes.'
  },
  {
    id: 't-35',
    topic: 'Oracle & PL/SQL',
    question: 'What is the difference between the SQL and PL/SQL languages?',
    answer: 'SQL is a declarative query language designed to retrieve and modify relational datasets. PL/SQL (Procedural Language/SQL) is Oracle\'s proprietary procedural extension, which supports variables, constants, conditional branching (`IF-THEN-ELSE`), loops (`FOR`/`WHILE`), exception blocks, package structures, and object-oriented programming techniques.'
  },
  {
    id: 't-36',
    topic: 'Oracle & PL/SQL',
    question: 'What is a database link (DB Link) in Oracle?',
    answer: 'A database link is a schema object in one database instance that enables users to access tables and database objects in another remote database instance. It provides complete network transparency:\n\n```sql\nSELECT * FROM employees@remote_link;\n```'
  },

  // ==========================================
  // --- FORMS & REPORTS ---
  // ==========================================
  {
    id: 't-37',
    topic: 'Forms & Reports',
    question: 'What is the difference between open_form, call_form, and new_form in Oracle Forms?',
    answer: 'These built-in procedures manage navigation and memory when launching a new form:\n\n- **`open_form`:** Launches a new form as an independent session. The original form remains visible and active, allowing operators to navigate freely back and forth between the two forms.\n- **`call_form`:** Launches the new form as a *modal* block. The calling form is temporarily disabled, and the user is strictly blocked from returning to it until they first close/exit the called form.\n- **`new_form`:** Exits the calling form, completely releases its memory, and loads the new form in its place. This completely replaces the original screen with the new one.'
  },
  {
    id: 't-38',
    topic: 'Forms & Reports',
    question: 'What are the two phases of block coordination in Oracle Forms master-detail relationships?',
    answer: 'Block coordination synchronizes the detail block when a master record is changed, using two phases:\n\n1. **Clear Phase:** Oracle Forms navigates internally to the detail block and flushes/removes all the existing detailed records to clear the screen.\n2. **Population Phase:** Oracle Forms automatically issues a `SELECT` statement to query the database and retrieve new detailed records that match the primary key value of the new current master record.'
  },
  {
    id: 't-39',
    topic: 'Forms & Reports',
    question: 'What are lexical references vs bind variables in Oracle Reports?',
    answer: 'They handle query parameterization differently:\n\n- **Bind Variables (`:param_name`):** Used to pass data values safely into standard SQL queries, acting like prepared statements parameters. They cannot change the query structure.\n- **Lexical References (`&param_name`):** Act as dynamic string place-holders. Oracle Reports replaces the lexical parameter with raw SQL text prior to compiling the statement. This allows you to dynamically inject custom `WHERE`, `ORDER BY`, or even table names into the query at runtime.'
  },
  {
    id: 't-40',
    topic: 'Forms & Reports',
    question: 'What is a format trigger in Oracle Reports?',
    answer: 'A format trigger is a PL/SQL function attached to a layout object (like a field, frame, or text item). It executes right before the layout object is formatted. By returning `TRUE` or `FALSE`, the format trigger determines whether the object should be visible or completely excluded from the final printed report at runtime.'
  }
];
