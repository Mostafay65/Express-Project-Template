import mongoose from 'mongoose';
import "dotenv/config";

process.on('uncaughtException', err => {
  console.log('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  process.exit(1);
});

import app from './app.js';

const DB = process.env.CONNECTION_STRING;

mongoose
  .connect(DB)
  .then(() => console.log('DB connection successful!'))
  .catch(err => console.log('Error connecting to the database: 💥', err.message));

const port = process.env.PORT || 3000;
const server = app.listen(port, () => {
  console.log(`App running on port ${port}...`);
});

process.on('unhandledRejection', err => {
  console.log('UNHANDLED REJECTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});
