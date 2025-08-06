#!/bin/bash

# Build script for enterprise application

# Build backend
cd backend
echo "Building backend..."
npm run build
cd ..

# Build frontend
cd frontend
echo "Building frontend..."
npm run build
cd ..

echo "Build complete!"