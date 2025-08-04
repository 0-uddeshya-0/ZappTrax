#!/bin/bash

# ZappTrax Project Setup Script
# This script sets up the entire ZappTrax development environment

set -e  # Exit on any error

echo "🚀 Setting up ZappTrax Development Environment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_header() {
    echo -e "\n${BLUE}=== $1 ===${NC}\n"
}

# Check if required tools are installed
check_requirements() {
    print_header "Checking Requirements"
    
    # Check Docker
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    print_status "✓ Docker found"
    
    # Check Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    print_status "✓ Docker Compose found"
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18+ first."
        exit 1
    fi
    
    NODE_VERSION=$(node -v | cut -d'.' -f1 | sed 's/v//')
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_error "Node.js version 18 or higher is required. Current version: $(node -v)"
        exit 1
    fi
    print_status "✓ Node.js $(node -v) found"
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed."
        exit 1
    fi
    print_status "✓ npm $(npm -v) found"
}

# Copy environment file
setup_environment() {
    print_header "Setting up Environment"
    
    if [ ! -f .env ]; then
        if [ -f .env.example ]; then
            cp .env.example .env
            print_status "✓ Created .env file from .env.example"
            print_warning "Please update .env file with your actual values"
        else
            print_error ".env.example file not found"
            exit 1
        fi
    else
        print_status "✓ .env file already exists"
    fi
}

# Install dependencies for all modules
install_dependencies() {
    print_header "Installing Dependencies"
    
    # Root dependencies
    print_status "Installing root dependencies..."
    npm install
    
    # Backend dependencies
    if [ -d "backend" ]; then
        print_status "Installing backend dependencies..."
        cd backend
        npm install
        cd ..
    fi
    
    # Frontend dependencies
    if [ -d "frontend-web" ]; then
        print_status "Installing frontend-web dependencies..."
        cd frontend-web
        npm install
        cd ..
    fi
    
    # Mobile dependencies
    if [ -d "mobile-app" ]; then
        print_status "Installing mobile-app dependencies..."
        cd mobile-app
        npm install
        cd ..
    fi
    
    # CMS dependencies
    if [ -d "cms" ]; then
        print_status "Installing CMS dependencies..."
        cd cms
        npm install
        cd ..
    fi
    
    # Shared dependencies
    if [ -d "shared" ]; then
        print_status "Installing shared dependencies..."
        cd shared
        npm install
        npm run build
        cd ..
    fi
    
    print_status "✓ All dependencies installed"
}

# Start Docker services
start_services() {
    print_header "Starting Services"
    
    print_status "Starting database and infrastructure services..."
    docker-compose up -d postgres redis chromadb
    
    # Wait for PostgreSQL to be ready
    print_status "Waiting for PostgreSQL to be ready..."
    until docker-compose exec postgres pg_isready -U zapptrax; do
        sleep 2
    done
    print_status "✓ PostgreSQL is ready"
    
    # Wait for Redis to be ready
    print_status "Waiting for Redis to be ready..."
    until docker-compose exec redis redis-cli ping | grep PONG; do
        sleep 2
    done
    print_status "✓ Redis is ready"
    
    print_status "✓ Infrastructure services started"
}

# Setup database
setup_database() {
    print_header "Setting up Database"
    
    if [ -d "backend" ]; then
        cd backend
        
        print_status "Generating Prisma client..."
        npx prisma generate
        
        print_status "Running database migrations..."
        npx prisma db push
        
        print_status "Seeding database..."
        npm run seed
        
        cd ..
        print_status "✓ Database setup completed"
    else
        print_warning "Backend directory not found, skipping database setup"
    fi
}

# Build and start all services
start_all_services() {
    print_header "Starting All Services"
    
    print_status "Building and starting all services..."
    docker-compose up -d
    
    print_status "✓ All services started"
}

# Show service status and URLs
show_status() {
    print_header "Service Status"
    
    echo "Services are starting up... This might take a few minutes."
    echo ""
    echo "Once ready, you can access:"
    echo "🌐 Frontend Web:     http://localhost:3000"
    echo "🔧 Backend API:      http://localhost:4000"
    echo "📚 API Documentation: http://localhost:4000/api"
    echo "🏢 CMS Admin:        http://localhost:1337"
    echo "💾 Database:         localhost:5432"
    echo "🔴 Redis:            localhost:6379"
    echo "🧠 ChromaDB:         http://localhost:8000"
    echo ""
    echo "To check service status: docker-compose ps"
    echo "To view logs: docker-compose logs -f [service-name]"
    echo "To stop all services: docker-compose down"
    echo ""
    print_status "Setup completed successfully! 🎉"
}

# Main setup flow
main() {
    echo "🎯 ZappTrax Development Environment Setup"
    echo "This script will set up the complete development environment."
    echo ""
    
    check_requirements
    setup_environment
    install_dependencies
    start_services
    setup_database
    start_all_services
    show_status
}

# Handle script interruption
cleanup() {
    print_warning "\nSetup interrupted. Cleaning up..."
    docker-compose down 2>/dev/null || true
    exit 1
}

trap cleanup INT TERM

# Run main function
main "$@"