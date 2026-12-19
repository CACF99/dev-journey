# Essential PostgreSQL Commands Cheat Sheet

Working with data in PostgreSQL relies on two sets of commands: **`psql` meta-commands** (for navigating databases in your terminal) and **SQL queries** (for reading, inserting, updating, and deleting records).

---

## 1. `psql` Terminal Navigation
*Note: Backslash commands do **not** require a semicolon (`;`).*

| Command | Description | Example |
| :--- | :--- | :--- |
| `psql -U username` | login the psql terminal>enter your password | `psql -U postgres` |
| `\l` | List all databases on the server | `\l` |
| `\! cls` | Clear `psql` terminal  | `\! cls` |
| `createdb -U postgres db-name` | Create a new db | `createdb -U postgres smart-brain` |
| `\c db_name` | Connect/switch to a specific database | `\c test` |
| `\dt` | List all tables in the current database | `\dt` |
| `\d table_name` | Inspect a table's columns, types, and constraints | `\d users` |
| `\q` | Quit `psql` and return to your system terminal | `\q` |

---

## 2. Core SQL Data Commands (CRUD)
*Note: Every SQL statement **must** end with a semicolon (`;`).*

### Create (Insert Data)
Add a new row to a table:
```sql
INSERT INTO users (name, email, age)
VALUES ('Alice', 'alice@example.com', 28);
```

### Read (Query & Filter Data)
```sql
-- Get all rows and columns
SELECT * FROM users;

-- Get specific columns with a condition
SELECT name, email FROM users WHERE age > 25;

-- Sort and limit results
SELECT * FROM users ORDER BY created_at DESC LIMIT 10;

-- Search partial text (case-insensitive)
SELECT * FROM users WHERE email ILIKE '%@gmail.com';
```

### Update (Modify Data)
> **Warning:** Always include a `WHERE` clause, or you will update every row in the table.

```sql
UPDATE users
SET age = 29
WHERE email = 'alice@example.com';
```

### Delete (Remove Data)
> **Warning:** Always include a `WHERE` clause, or you will delete every row in the table.

```sql
DELETE FROM users
WHERE id = 5;
```

---

## 3. Essential Table Management

### Create a New Table
```sql
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Modify an Existing Table
```sql
-- Add a new column
ALTER TABLE users ADD COLUMN is_active BOOLEAN DEFAULT true;

-- Remove a column
ALTER TABLE users DROP COLUMN is_active;
```

### Delete a Table Permanently
```sql
DROP TABLE posts;
```

---

## 4. Combining & Summarizing Data

```sql
-- Count total rows
SELECT COUNT(*) FROM users;

-- Group and count occurrences
SELECT age, COUNT(*) FROM users GROUP BY age;

-- Combine two related tables (JOIN)
SELECT users.name, posts.title
FROM users
JOIN posts ON users.id = posts.user_id;
```
