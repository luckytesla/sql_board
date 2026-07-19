import { TableSchema } from '../types';

export const TABLE_SCHEMAS: TableSchema[] = [
  {
    name: 'employees',
    description: 'Contains HR records of company employees, their salaries, hierarchy, and department assignments.',
    columns: [
      { name: 'id', type: 'INT', description: 'Primary key of the employee' },
      { name: 'name', type: 'VARCHAR', description: 'Full name of the employee' },
      { name: 'department_id', type: 'INT', description: 'Foreign key referencing departments.id' },
      { name: 'salary', type: 'INT', description: 'Annual base salary in USD' },
      { name: 'manager_id', type: 'INT', description: 'Self-referencing foreign key to employees.id (manager of this employee)' },
      { name: 'hire_date', type: 'DATE', description: 'The date the employee was hired (YYYY-MM-DD)' }
    ]
  },
  {
    name: 'departments',
    description: 'Corporate organizational divisions, budgets, and physical office locations.',
    columns: [
      { name: 'id', type: 'INT', description: 'Primary key of the department' },
      { name: 'name', type: 'VARCHAR', description: 'Name of the department (e.g., Engineering, Sales)' },
      { name: 'location', type: 'VARCHAR', description: 'City where the department is situated' },
      { name: 'budget', type: 'INT', description: 'Annual departmental operating budget in USD' }
    ]
  },
  {
    name: 'sales',
    description: 'Tracks detailed transactions and sales deals registered by sales-enabled employees.',
    columns: [
      { name: 'id', type: 'INT', description: 'Primary key of the transaction' },
      { name: 'employee_id', type: 'INT', description: 'Foreign key referencing employees.id' },
      { name: 'amount', type: 'INT', description: 'The monetary deal size in USD' },
      { name: 'sale_date', type: 'DATE', description: 'The date of the sale (YYYY-MM-DD)' },
      { name: 'region', type: 'VARCHAR', description: 'Geographic market zone (North, West, East, South)' }
    ]
  },
  {
    name: 'customers',
    description: 'Profiles of users registered in the customer database.',
    columns: [
      { name: 'id', type: 'INT', description: 'Primary key of the customer' },
      { name: 'name', type: 'VARCHAR', description: 'Full name of the customer' },
      { name: 'email', type: 'VARCHAR', description: 'Electronic mail address' },
      { name: 'signup_date', type: 'DATE', description: 'The signup registration date (YYYY-MM-DD)' }
    ]
  },
  {
    name: 'orders',
    description: 'Detailed purchase orders placed by registered customers, with status details.',
    columns: [
      { name: 'id', type: 'INT', description: 'Primary key of the order' },
      { name: 'customer_id', type: 'INT', description: 'Foreign key referencing customers.id' },
      { name: 'order_date', type: 'DATE', description: 'Date the purchase occurred (YYYY-MM-DD)' },
      { name: 'total_amount', type: 'INT', description: 'Monetary transaction volume' },
      { name: 'status', type: 'VARCHAR', description: 'Shipping or processing status (Completed, Cancelled)' }
    ]
  },
  {
    name: 'website_events',
    description: 'High-volume telemetry events tracking website navigation streams.',
    columns: [
      { name: 'id', type: 'INT', description: 'Primary key of the telemetry record' },
      { name: 'user_id', type: 'INT', description: 'Foreign key referencing customers.id' },
      { name: 'event_time', type: 'TIMESTAMP', description: 'Timestamp when the trigger fired (YYYY-MM-DD HH:MM:SS)' },
      { name: 'event_type', type: 'VARCHAR', description: 'Type of event (view, click, purchase)' },
      { name: 'page_url', type: 'VARCHAR', description: 'The URI path navigated to' }
    ]
  }
];

export const SEED_DATA: Record<string, any[]> = {
  employees: [
    { id: 1, name: "Alice Smith", department_id: 1, salary: 120000, manager_id: null, hire_date: "2021-01-15" },
    { id: 2, name: "Bob Jones", department_id: 1, salary: 95000, manager_id: 1, hire_date: "2021-06-20" },
    { id: 3, name: "Charlie Brown", department_id: 1, salary: 80000, manager_id: 1, hire_date: "2022-03-10" },
    { id: 4, name: "Diana Prince", department_id: 2, salary: 140000, manager_id: null, hire_date: "2020-05-01" },
    { id: 5, name: "Evan Wright", department_id: 2, salary: 110000, manager_id: 4, hire_date: "2021-11-12" },
    { id: 6, name: "Fiona Gallagher", department_id: 2, salary: 90000, manager_id: 4, hire_date: "2022-08-15" },
    { id: 7, name: "George Miller", department_id: 3, salary: 105000, manager_id: null, hire_date: "2019-12-01" },
    { id: 8, name: "Hannah Abbott", department_id: 3, salary: 105000, manager_id: 7, hire_date: "2021-02-18" },
    { id: 9, name: "Ian Malcolm", department_id: 3, salary: 75000, manager_id: 7, hire_date: "2023-01-10" },
    { id: 10, name: "Julia Roberts", department_id: 2, salary: 140000, manager_id: null, hire_date: "2020-02-28" }
  ],
  departments: [
    { id: 1, name: "Engineering", location: "New York", budget: 500000 },
    { id: 2, name: "Product", location: "San Francisco", budget: 600000 },
    { id: 3, name: "Marketing", location: "Chicago", budget: 300000 },
    { id: 4, name: "Sales", location: "Austin", budget: 400000 }
  ],
  sales: [
    { id: 1, employee_id: 2, amount: 15000, sale_date: "2023-01-05", region: "North" },
    { id: 2, employee_id: 3, amount: 8000, sale_date: "2023-01-12", region: "North" },
    { id: 3, employee_id: 2, amount: 22000, sale_date: "2023-01-15", region: "North" },
    { id: 4, employee_id: 5, amount: 30000, sale_date: "2023-01-08", region: "West" },
    { id: 5, employee_id: 6, amount: 12000, sale_date: "2023-01-18", region: "West" },
    { id: 6, employee_id: 8, amount: 18000, sale_date: "2023-01-10", region: "East" },
    { id: 7, employee_id: 9, amount: 9000, sale_date: "2023-01-22", region: "East" },
    { id: 8, employee_id: 2, amount: 14000, sale_date: "2023-02-01", region: "North" },
    { id: 9, employee_id: 5, amount: 25000, sale_date: "2023-02-05", region: "West" },
    { id: 10, employee_id: 8, amount: 20000, sale_date: "2023-02-12", region: "East" },
    { id: 11, employee_id: 6, amount: 15000, sale_date: "2023-02-15", region: "West" },
    { id: 12, employee_id: 3, amount: 11000, sale_date: "2023-02-18", region: "North" }
  ],
  customers: [
    { id: 101, name: "Vince McMahon", email: "vince@wwe.com", signup_date: "2022-05-10" },
    { id: 102, name: "Triple H", email: "hhh@wwe.com", signup_date: "2022-06-15" },
    { id: 103, name: "Shawn Michaels", email: "shawn@wwe.com", signup_date: "2022-07-22" },
    { id: 104, name: "The Undertaker", email: "taker@deathvalley.com", signup_date: "2022-08-01" },
    { id: 105, name: "Stone Cold", email: "austin@316.com", signup_date: "2022-09-10" }
  ],
  orders: [
    { id: 501, customer_id: 101, order_date: "2023-01-10", total_amount: 250, status: "Completed" },
    { id: 502, customer_id: 101, order_date: "2023-01-15", total_amount: 120, status: "Completed" },
    { id: 503, customer_id: 102, order_date: "2023-01-12", total_amount: 450, status: "Completed" },
    { id: 504, customer_id: 101, order_date: "2023-02-02", total_amount: 310, status: "Completed" },
    { id: 505, customer_id: 103, order_date: "2023-01-20", total_amount: 80, status: "Cancelled" },
    { id: 506, customer_id: 104, order_date: "2023-01-25", total_amount: 600, status: "Completed" },
    { id: 507, customer_id: 102, order_date: "2023-02-05", total_amount: 150, status: "Completed" },
    { id: 508, customer_id: 101, order_date: "2023-02-10", total_amount: 90, status: "Completed" },
    { id: 509, customer_id: 105, order_date: "2023-02-15", total_amount: 190, status: "Completed" },
    { id: 510, customer_id: 104, order_date: "2023-02-20", total_amount: 400, status: "Completed" },
    { id: 511, customer_id: 103, order_date: "2023-02-22", total_amount: 150, status: "Completed" }
  ],
  website_events: [
    { id: 1001, user_id: 101, event_time: "2023-01-10 10:00:00", event_type: "view", page_url: "/home" },
    { id: 1002, user_id: 101, event_time: "2023-01-10 10:02:00", event_type: "click", page_url: "/product/1" },
    { id: 1003, user_id: 101, event_time: "2023-01-10 10:05:00", event_type: "purchase", page_url: "/checkout" },
    { id: 1004, user_id: 102, event_time: "2023-01-12 14:00:00", event_type: "view", page_url: "/home" },
    { id: 1005, user_id: 102, event_time: "2023-01-12 14:15:00", event_type: "view", page_url: "/about" },
    { id: 1006, user_id: 103, event_time: "2023-01-20 09:30:00", event_type: "view", page_url: "/home" },
    { id: 1007, user_id: 103, event_time: "2023-01-20 09:32:00", event_type: "click", page_url: "/product/2" },
    { id: 1008, user_id: 104, event_time: "2023-01-25 11:00:00", event_type: "view", page_url: "/home" },
    { id: 1009, user_id: 104, event_time: "2023-01-25 11:10:00", event_type: "purchase", page_url: "/checkout" },
    { id: 1010, user_id: 101, event_time: "2023-02-02 16:00:00", event_type: "view", page_url: "/home" }
  ]
};
