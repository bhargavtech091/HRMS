# HRMS Starter (Backend + Frontend)

This archive contains a minimal starter for the HRMS assignment.

Backend: Node.js + Express + Sequelize (Postgres)
Frontend: React (minimal pages)

Instructions:
1. Extract and open backend folder
2. Copy `backend/.env.example` to `backend/.env` and fill DB credentials and JWT_SECRET.
3. Install backend deps: `cd backend && npm install`
4. Run seed to initialize tables: `node seed.js`
5. Start backend: `npm run dev`
6. Install frontend deps: `cd frontend && npm install`
7. Start frontend: `npm start`

Notes:
- This is a starter skeleton focusing on file structure & core endpoints.
- You may want to replace naive password in seed with a bcrypt hash, and add migrations for production.
