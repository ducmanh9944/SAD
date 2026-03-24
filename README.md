# Microservices Django System

## Services
- staff-service (MySQL): Manage items
- customer-service (MySQL): Auth, cart, search
- laptop-service (PostgreSQL): Laptop products
- mobile-service (PostgreSQL): Mobile products
- frontend (React + Nginx): User interface dashboard

## Frontend Stack
- React (Vite)
- TailwindCSS
- Axios
- React Router DOM

## Frontend Pages
- `/login`: Login page
- `/register`: Register page
- `/`: Home page with search and product type filter
- `/products/:type/:id`: Product detail page
- `/cart`: Cart page (update quantity, remove item)
- `/admin`: Staff dashboard (stats)
- `/admin/items`: Manage items CRUD table

## How to Run

1. Build and start all services:
   ```sh
   docker-compose up --build
   ```
2. Each service will be available at:
   - frontend: http://localhost:3000
   - staff-service: http://localhost:8001
   - customer-service: http://localhost:8002
   - laptop-service: http://localhost:8003
   - mobile-service: http://localhost:8004

3. Auto migration + seed run inside each service at startup.

4. Default seeded users:
   - staff-service: `staff` / `Staff@123456`
   - customer-service: `customer` / `Customer@123456`

5. If this is not your first run and you want re-initialize databases from scratch:
   ```sh
   docker-compose down -v
   docker-compose up --build
   ```

## API Endpoints
See each service's `app/urls.py` for details.

## Notes
- Uses JWT for authentication (customer-service)
- Uses Celery and Redis for async tasks (optional)
- Uses .env for configuration
- Logging and error handling included
- Pagination enabled for list APIs
- Each service has its own database: `staff_db`, `customer_db`, `laptop_db`, `mobile_db`
- Each product service seeds 5 sample products automatically
- Frontend is prewired to call backend APIs from browser via localhost ports
