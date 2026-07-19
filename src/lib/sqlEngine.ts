import alasql from 'alasql';
import { SEED_DATA } from '../data/dbData';
import { QueryResult, ValidationResult } from '../types';

/**
 * Executes a SQL query against the seeded in-memory database.
 * Isolates the database on each run to prevent state pollution.
 */
export function executeQuery(query: string, tablesToSeed: string[]): QueryResult {
  try {
    // 1. Reset AlaSQL and recreate database
    alasql('DROP DATABASE IF EXISTS playground_db');
    alasql('CREATE DATABASE playground_db');
    alasql('USE playground_db');

    // 2. Create tables and seed data
    for (const tableName of tablesToSeed) {
      const data = SEED_DATA[tableName];
      if (!data || data.length === 0) continue;

      // Extract keys to define table schema columns
      const firstRow = data[0];
      const columnDefs = Object.keys(firstRow)
        .map(key => {
          const val = firstRow[key];
          let type = 'VARCHAR';
          if (typeof val === 'number') type = Number.isInteger(val) ? 'INT' : 'FLOAT';
          return `\`${key}\` ${type}`;
        })
        .join(', ');

      // Create table
      alasql(`CREATE TABLE \`${tableName}\` (${columnDefs})`);

      // Seed data - alaSQL supports inserting arrays of objects natively using placeholder syntax or direct data reference
      // We can insert rows one by one or feed the array
      for (const row of data) {
        // Create parameter keys
        const keys = Object.keys(row);
        const colNames = keys.map(k => `\`${k}\``).join(', ');
        const placeholders = keys.map(() => '?').join(', ');
        const values = keys.map(k => row[k]);
        alasql(`INSERT INTO \`${tableName}\` (${colNames}) VALUES (${placeholders})`, values);
      }
    }

    // 3. Clean up the query string slightly (some engines add trailing comments or semi-colons)
    const formattedQuery = query.trim().replace(/;$/, '');

    // 4. Run user query
    const results = alasql(formattedQuery);

    if (!results) {
      return {
        success: true,
        columns: [],
        rows: [],
        rowCount: 0
      };
    }

    // 5. Handle different formats returned by alasql
    let rows: any[] = [];
    if (Array.isArray(results)) {
      rows = results;
    } else {
      rows = [results];
    }

    // Extract columns from first row if rows exist
    const columns = rows.length > 0 ? Object.keys(rows[0]) : [];

    return {
      success: true,
      columns,
      rows,
      rowCount: rows.length
    };
  } catch (error: any) {
    return {
      success: false,
      columns: [],
      rows: [],
      rowCount: 0,
      error: error?.message || 'Unknown database execution error'
    };
  }
}

/**
 * Validates a user query against the official solution.
 */
export function validateQuery(
  userQuery: string,
  solutionQuery: string,
  tablesToSeed: string[]
): ValidationResult {
  // 1. Run correct solution
  const expectedResult = executeQuery(solutionQuery, tablesToSeed);
  if (!expectedResult.success) {
    return {
      passed: false,
      message: `Critial Error: Expected query failed to build/run: ${expectedResult.error}`
    };
  }

  // 2. Run user query
  const userResult = executeQuery(userQuery, tablesToSeed);
  if (!userResult.success) {
    return {
      passed: false,
      message: `Syntax Error: ${userResult.error}`,
      userResult: []
    };
  }

  // 3. Check Row count
  if (userResult.rowCount !== expectedResult.rowCount) {
    return {
      passed: false,
      message: `Row count mismatch. Expected ${expectedResult.rowCount} rows, but your query returned ${userResult.rowCount} rows.`,
      userResult: userResult.rows,
      expectedResult: expectedResult.rows
    };
  }

  // 4. Compare schemas (column counts)
  if (userResult.columns.length !== expectedResult.columns.length) {
    return {
      passed: false,
      message: `Column count mismatch. Expected ${expectedResult.columns.length} columns (${expectedResult.columns.join(', ')}), but got ${userResult.columns.length} columns (${userResult.columns.join(', ')}).`,
      userResult: userResult.rows,
      expectedResult: expectedResult.rows
    };
  }

  // 5. Compare datasets row-by-row
  // Normalize comparisons by converting keys to lowercase
  const normalizeRow = (row: any) => {
    if (!row) return {};
    const normalized: Record<string, any> = {};
    for (const key of Object.keys(row)) {
      // Round numeric values slightly to prevent floating point differences in aggregates
      let val = row[key];
      if (typeof val === 'number') {
        val = Math.round((val + Number.EPSILON) * 100) / 100;
      }
      normalized[key.toLowerCase()] = val;
    }
    return normalized;
  };

  for (let i = 0; i < expectedResult.rows.length; i++) {
    const userRowNormalized = normalizeRow(userResult.rows[i]);
    const expectedRowNormalized = normalizeRow(expectedResult.rows[i]);

    // Check all expected keys are in user row and match
    for (const key of Object.keys(expectedRowNormalized)) {
      if (userRowNormalized[key] === undefined) {
        // Let's check if there is an exact key match or case match
        return {
          passed: false,
          message: `Missing column in row ${i + 1}. Expected column named "${key}".`,
          userResult: userResult.rows,
          expectedResult: expectedResult.rows
        };
      }

      if (userRowNormalized[key] !== expectedRowNormalized[key]) {
        return {
          passed: false,
          message: `Value mismatch at row ${i + 1} under column "${key}". Expected value "${expectedRowNormalized[key]}", but your query produced "${userRowNormalized[key]}".`,
          userResult: userResult.rows,
          expectedResult: expectedResult.rows
        };
      }
    }
  }

  return {
    passed: true,
    message: 'Success! Your query executed correctly and returned the exact matching dataset.',
    userResult: userResult.rows,
    expectedResult: expectedResult.rows
  };
}
