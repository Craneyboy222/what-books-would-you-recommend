#!/bin/bash

# Database seeding script

# Seed the database with initial data using Knex.js
echo "Seeding database..."
cd backend
npx knex seed:run --env production
cd ..

echo "Database seeding complete!"