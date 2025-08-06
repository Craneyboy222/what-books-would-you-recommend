#!/bin/bash

# Test script for enterprise application

# Run backend tests
echo "Running backend tests..."
(cd backend && npm test)

# Run frontend tests
echo "Running frontend tests..."
(cd frontend && npm test)

echo "All tests completed!"