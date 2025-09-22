// Database setup script for AyurSutra
const { Client } = require("pg")
const fs = require("fs")
const path = require("path")

async function setupDatabase() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL || "postgresql://localhost:5432/ayursutra",
  })

  try {
    await client.connect()
    console.log("Connected to database")

    // Read and execute schema creation script
    const schemaSQL = fs.readFileSync(path.join(__dirname, "01-create-database-schema.sql"), "utf8")

    await client.query(schemaSQL)
    console.log("Database schema created successfully")

    // Read and execute seed script
    const seedSQL = fs.readFileSync(path.join(__dirname, "02-seed-treatment-types.sql"), "utf8")

    await client.query(seedSQL)
    console.log("Database seeded successfully")
  } catch (error) {
    console.error("Database setup failed:", error)
    process.exit(1)
  } finally {
    await client.end()
  }
}

setupDatabase()
