#!/bin/bash

# Database migration script

# Run migrations with Knex.js
echo "Running database migrations..."
cd backend
npx knex migrate:latest --env production
cd ..

echo "Database migrations applied!"