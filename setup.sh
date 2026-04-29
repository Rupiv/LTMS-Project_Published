#!/bin/bash

# LTMS - Quick Setup Script
# This script automates the setup of both backend and frontend

echo "======================================"
echo "  LTMS - Setup Wizard"
echo "  Learning & Training Management System"
echo "======================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v14 or higher"
    echo "Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo "✅ npm found: $(npm --version)"
echo ""

# Backend Setup
echo "📦 Setting up Backend..."
echo ""

if [ ! -d "backend" ]; then
    echo "❌ Backend directory not found"
    exit 1
fi

cd backend

if [ ! -f ".env" ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your configuration."
else
    echo "✅ .env file already exists"
fi

echo "Installing backend dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Backend dependencies installed successfully"
else
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

cd ..
echo ""

# Frontend Setup
echo "📦 Setting up Frontend..."
echo ""

if [ ! -d "frontend" ]; then
    echo "❌ Frontend directory not found"
    exit 1
fi

cd frontend

if [ ! -f ".env" ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo "✅ .env file created"
else
    echo "✅ .env file already exists"
fi

echo "Installing frontend dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed successfully"
else
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

cd ..
echo ""

# Final instructions
echo "======================================"
echo "✅ Setup Complete!"
echo "======================================"
echo ""
echo "Next steps:"
echo ""
echo "1. Update Configuration:"
echo "   - Edit backend/.env with your MongoDB URI and JWT secret"
echo "   - Edit frontend/.env with your API URL"
echo ""
echo "2. Start MongoDB:"
echo "   - Windows: net start MongoDB"
echo "   - macOS: brew services start mongodb-community"
echo "   - Linux: sudo service mongod start"
echo ""
echo "3. Start Backend (in terminal 1):"
echo "   cd backend && npm run dev"
echo ""
echo "4. Start Frontend (in terminal 2):"
echo "   cd frontend && npm start"
echo ""
echo "5. Open browser:"
echo "   http://localhost:3000"
echo ""
echo "Default Login:"
echo "  Email: admin@ltms.com"
echo "  Password: admin123"
echo ""
echo "For detailed instructions, see INSTALLATION.md"
echo "======================================"
