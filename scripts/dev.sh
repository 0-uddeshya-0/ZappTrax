#!/bin/bash

# ZappTrax Development Scripts
# Collection of utility scripts for development workflow

set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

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

# Show help
show_help() {
    echo "ZappTrax Development Scripts"
    echo ""
    echo "Usage: ./scripts/dev.sh [command]"
    echo ""
    echo "Commands:"
    echo "  start          Start all development services"
    echo "  stop           Stop all services"
    echo "  restart        Restart all services"
    echo "  status         Show service status"
    echo "  logs           Show logs for all services"
    echo "  logs [service] Show logs for specific service"
    echo "  clean          Clean up containers and volumes"
    echo "  reset          Reset database and restart services"
    echo "  build          Build all Docker images"
    echo "  test           Run all tests"
    echo "  lint           Run linting for all modules"
    echo "  format         Format code for all modules"
    echo "  db:reset       Reset database with fresh data"
    echo "  db:seed        Seed database with sample data"
    echo "  db:studio      Open Prisma Studio"
    echo "  mobile         Start mobile development environment"
    echo "  help           Show this help message"
    echo ""
}

# Start development services
start_dev() {
    print_header "Starting Development Services"
    
    # Start infrastructure first
    print_status "Starting infrastructure services..."
    docker-compose up -d postgres redis chromadb
    
    # Wait for services to be ready
    print_status "Waiting for services to be ready..."
    sleep 5
    
    # Start backend in development mode
    print_status "Starting backend in development mode..."
    docker-compose up -d backend
    
    # Start frontend in development mode
    print_status "Starting frontend in development mode..."
    docker-compose up -d frontend-web
    
    # Start CMS
    print_status "Starting CMS..."
    docker-compose up -d cms
    
    print_status "✓ All development services started"
    show_urls
}

# Stop all services
stop_services() {
    print_header "Stopping All Services"
    docker-compose down
    print_status "✓ All services stopped"
}

# Restart services
restart_services() {
    print_header "Restarting Services"
    stop_services
    start_dev
}

# Show service status
show_status() {
    print_header "Service Status"
    docker-compose ps
}

# Show logs
show_logs() {
    if [ -n "$1" ]; then
        print_header "Logs for $1"
        docker-compose logs -f "$1"
    else
        print_header "Logs for All Services"
        docker-compose logs -f
    fi
}

# Clean up containers and volumes
clean_up() {
    print_header "Cleaning Up"
    
    print_warning "This will remove all containers, networks, and volumes."
    read -p "Are you sure? (y/N) " -n 1 -r
    echo
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        docker-compose down -v --remove-orphans
        docker system prune -f
        print_status "✓ Cleanup completed"
    else
        print_status "Cleanup cancelled"
    fi
}

# Reset database
reset_db() {
    print_header "Resetting Database"
    
    print_warning "This will delete all data and recreate the database."
    read -p "Are you sure? (y/N) " -n 1 -r
    echo
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        docker-compose stop backend
        docker-compose exec postgres dropdb -U zapptrax zapptrax_db || true
        docker-compose exec postgres createdb -U zapptrax zapptrax_db
        
        # Run migrations and seed
        cd backend
        npx prisma db push
        npm run seed
        cd ..
        
        docker-compose start backend
        print_status "✓ Database reset completed"
    else
        print_status "Database reset cancelled"
    fi
}

# Seed database
seed_db() {
    print_header "Seeding Database"
    
    cd backend
    npm run seed
    cd ..
    
    print_status "✓ Database seeded"
}

# Open Prisma Studio
open_studio() {
    print_header "Opening Prisma Studio"
    
    cd backend
    npx prisma studio
    cd ..
}

# Build all images
build_images() {
    print_header "Building Docker Images"
    docker-compose build
    print_status "✓ All images built"
}

# Run tests
run_tests() {
    print_header "Running Tests"
    
    # Backend tests
    if [ -d "backend" ]; then
        print_status "Running backend tests..."
        cd backend
        npm test
        cd ..
    fi
    
    # Frontend tests
    if [ -d "frontend-web" ]; then
        print_status "Running frontend tests..."
        cd frontend-web
        npm test -- --passWithNoTests
        cd ..
    fi
    
    print_status "✓ All tests completed"
}

# Run linting
run_lint() {
    print_header "Running Linting"
    
    # Backend linting
    if [ -d "backend" ]; then
        print_status "Linting backend..."
        cd backend
        npm run lint
        cd ..
    fi
    
    # Frontend linting
    if [ -d "frontend-web" ]; then
        print_status "Linting frontend..."
        cd frontend-web
        npm run lint
        cd ..
    fi
    
    print_status "✓ Linting completed"
}

# Format code
format_code() {
    print_header "Formatting Code"
    
    # Backend formatting
    if [ -d "backend" ]; then
        print_status "Formatting backend..."
        cd backend
        npm run format
        cd ..
    fi
    
    # Frontend formatting (if prettier script exists)
    if [ -d "frontend-web" ]; then
        print_status "Formatting frontend..."
        cd frontend-web
        npx prettier --write . || true
        cd ..
    fi
    
    print_status "✓ Code formatting completed"
}

# Start mobile development
start_mobile() {
    print_header "Starting Mobile Development"
    
    if [ -d "mobile-app" ]; then
        cd mobile-app
        print_status "Starting Expo development server..."
        npm start
        cd ..
    else
        print_error "Mobile app directory not found"
    fi
}

# Show service URLs
show_urls() {
    echo ""
    echo "🌐 Available Services:"
    echo "   Frontend Web:      http://localhost:3000"
    echo "   Backend API:       http://localhost:4000"
    echo "   API Docs:          http://localhost:4000/api"
    echo "   CMS Admin:         http://localhost:1337"
    echo "   ChromaDB:          http://localhost:8000"
    echo "   Prisma Studio:     http://localhost:5555 (run 'npm run db:studio')"
    echo ""
}

# Reset everything and start fresh
reset_all() {
    print_header "Full Reset"
    
    print_warning "This will:"
    echo "  - Stop all services"
    echo "  - Remove all containers and volumes"
    echo "  - Rebuild images"
    echo "  - Reset database"
    echo "  - Start services"
    echo ""
    read -p "Are you sure? (y/N) " -n 1 -r
    echo
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        stop_services
        clean_up
        build_images
        start_dev
        reset_db
        print_status "✓ Full reset completed"
    else
        print_status "Reset cancelled"
    fi
}

# Main command handler
case "$1" in
    "start")
        start_dev
        ;;
    "stop")
        stop_services
        ;;
    "restart")
        restart_services
        ;;
    "status")
        show_status
        ;;
    "logs")
        show_logs "$2"
        ;;
    "clean")
        clean_up
        ;;
    "reset")
        reset_all
        ;;
    "build")
        build_images
        ;;
    "test")
        run_tests
        ;;
    "lint")
        run_lint
        ;;
    "format")
        format_code
        ;;
    "db:reset")
        reset_db
        ;;
    "db:seed")
        seed_db
        ;;
    "db:studio")
        open_studio
        ;;
    "mobile")
        start_mobile
        ;;
    "help"|"")
        show_help
        ;;
    *)
        print_error "Unknown command: $1"
        show_help
        exit 1
        ;;
esac