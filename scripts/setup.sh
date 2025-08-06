#!/bin/bash

# Setup script for enterprise application

# Update and install necessary packages
sudo apt-get update && sudo apt-get install -y nodejs npm postgresql postgresql-contrib

# Install project dependencies
echo "Installing backend dependencies..."
(cd backend && npm install)

echo "Installing frontend dependencies..."
(cd frontend && npm install)

# Set up PostgreSQL database
echo "Setting up PostgreSQL database..."
sudo -u postgres psql -c "CREATE DATABASE enterprise_app;"
sudo -u postgres psql -d enterprise_app -c "CREATE USER enterprise_user WITH PASSWORD 'securepassword';"
sudo -u postgres psql -d enterprise_app -c "ALTER ROLE enterprise_user SET client_encoding TO 'utf8';"
sudo -u postgres psql -d enterprise_app -c "ALTER ROLE enterprise_user SET default_transaction_isolation TO 'read committed';"
sudo -u postgres psql -d enterprise_app -c "ALTER ROLE enterprise_user SET timezone TO 'UTC';"
sudo -u postgres psql -d enterprise_app -c "GRANT ALL PRIVILEGES ON DATABASE enterprise_app TO enterprise_user;"

# Apply migrations
./scripts/migrate.sh

# Seed the database
./scripts/seed.sh

# Environment setup
cp .env.example .env

echo "Setup complete!"