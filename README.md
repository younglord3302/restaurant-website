# Restaurant Website

A full-stack restaurant website built with React (frontend) and Node.js (backend).

## Project Structure

This project consists of two main parts:

- `client/` - React frontend application
- `server/` - Node.js backend API server

## Features

- **Homepage** - Welcome page with restaurant information
- **Menu** - Display restaurant menu items
- **Reservations** - Make table reservations
- **About** - Restaurant history and information
- **Contact** - Contact information and location

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd restaurant-website
```

2. Install client dependencies:
```bash
cd client
npm install
```

3. Install server dependencies:
```bash
cd ../server
npm install
```

### Running the Application

1. Start the backend server:
```bash
cd server
npm start
```

2. Start the frontend (in a new terminal):
```bash
cd client
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000 (or configured port)

## Available Scripts

### Client
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

### Server
- `npm start` - Start the server
- `npm run dev` - Start with nodemon (development)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
