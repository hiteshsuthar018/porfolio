#!/bin/bash

echo ""
echo "🚀 Hitesh Suthar Portfolio — Setup Script"
echo "=========================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org"
  exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
  echo "❌ Node.js 18+ required. Current version: $(node -v)"
  exit 1
fi

echo "✅ Node.js $(node -v) detected"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
  echo "❌ npm install failed"
  exit 1
fi
echo "✅ Dependencies installed"
echo ""

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate
echo "✅ Prisma client generated"
echo ""

# Push schema to database
echo "🛢  Pushing schema to Neon DB..."
npx prisma db push
if [ $? -ne 0 ]; then
  echo "❌ Database push failed. Check your DATABASE_URL in .env"
  exit 1
fi
echo "✅ Schema pushed to database"
echo ""

# Seed database
echo "🌱 Seeding database with your portfolio data..."
npx ts-node --project tsconfig.json prisma/seed.ts
if [ $? -ne 0 ]; then
  echo "⚠️  Seed failed (data may already exist)"
fi
echo ""

# Start dev server
echo "🎉 Setup complete!"
echo ""
echo "Starting development server..."
echo ""
echo "  Portfolio:  http://localhost:3000"
echo "  Admin:      http://localhost:3000/login"
echo "  Username:   hitesh"
echo "  Password:   kk21kk21"
echo ""
npm run dev
