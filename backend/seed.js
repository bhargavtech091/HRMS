/*
Simple seed runner: run with `node seed.js` after setting .env
This creates tables (sync) and inserts sample data.
*/
require('dotenv').config();
const db = require('./src/db');
const Organisation = require('./src/models/organisation');
const User = require('./src/models/user');
const Employee = require('./src/models/employee');
const Team = require('./src/models/team');
const EmployeeTeam = require('./src/models/employeeTeam');

async function seed(){
  await db.sync({ force: true });
  const org = await Organisation.create({ name: 'Demo Org' });
  const user = await User.create({ organisation_id: org.id, email: 'admin@demo.com', password_hash: 'changeme', name: 'Admin' });
  const e1 = await Employee.create({ organisation_id: org.id, first_name: 'Alice', last_name: 'Lee', email: 'alice@demo.com' });
  const e2 = await Employee.create({ organisation_id: org.id, first_name: 'Bob', last_name: 'Kim', email: 'bob@demo.com' });
  const t1 = await Team.create({ organisation_id: org.id, name: 'Math Tutors' });
  await EmployeeTeam.create({ employee_id: e1.id, team_id: t1.id });
  console.log('Seed complete');
  process.exit(0);
}
seed();
