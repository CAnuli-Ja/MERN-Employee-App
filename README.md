# Ultimate MERN Stack Application

A full-stack web application built with MongoDB, Express.js, React, and Node.js (MERN stack).

## Features

- Employee record management system
- Create, Read, Update, Delete (CRUD) operations
- MongoDB Atlas database integration
- React frontend with Tailwind CSS styling
- Express.js REST API backend

## Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account
- Git

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ultimate-mern.git
   cd ultimate-mern
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Set up environment variables**
   ```bash
   cp config.env.example config.env
   ```
   Edit `config.env` and add your MongoDB Atlas connection string.

## Configuration

### MongoDB Atlas Setup

1. Create a MongoDB Atlas account at [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Create a database user with read/write permissions
4. Whitelist your IP address in Network Access
5. Get your connection string and add it to `config.env`

### Environment Variables

Copy `config.env.example` to `config.env` and update with your values:

```
PORT=5050
ATLAS_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/your-database?retryWrites=true&w=majority&appName=YourApp
```

## Running the Application

1. **Start the backend server**
   ```bash
   npm start
   # or for development with auto-restart
   npm run dev
   ```

2. **Start the frontend development server** (in a new terminal)
   ```bash
   cd client
   npm run dev
   ```

3. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5050

## API Endpoints

- `GET /records` - Get all employee records
- `GET /records/:id` - Get a specific employee record
- `POST /records` - Create a new employee record
- `PATCH /records/:id` - Update an employee record
- `DELETE /records/:id` - Delete an employee record

## Project Structure

```
ultimate-mern/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   └── ...
│   └── package.json
├── db/                     # Database configuration
├── routes/                 # Express.js routes
├── server.js              # Express.js server
├── package.json           # Backend dependencies
├── config.env.example     # Environment variables template
└── README.md
```

## Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **dotenv** - Environment variable management
- **cors** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling framework

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Security Notes

- Never commit your `config.env` file
- Keep your MongoDB credentials secure
- Use environment variables for all sensitive data
- Regularly update dependencies

## License

This project is licensed under the MIT License.