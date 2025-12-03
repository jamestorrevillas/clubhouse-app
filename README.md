# Clubhouse App

An exclusive members-only clubhouse where users can write anonymous posts. Members can see who authored each message, while non-members only see the content.

## Features

- **User Authentication** - Sign up and login with email/password using Passport.js
- **Password Security** - Passwords hashed with bcrypt
- **Membership System** - Users can join the club by entering a secret passcode
- **Admin Privileges** - Admins can delete any message
- **Anonymous Posting** - Non-members see messages without author info
- **Member Benefits** - Members can see author names and timestamps

## Tech Stack

- **Backend**: Node.js, Express 5
- **Database**: PostgreSQL
- **Authentication**: Passport.js (Local Strategy)
- **Sessions**: express-session with connect-pg-simple
- **Templating**: EJS
- **Validation**: express-validator
- **Styling**: Bootstrap 5 + Bootstrap Icons

## Project Structure

```
clubhouse-app/
├── app.js                 # Express app entry point
├── config/
│   └── passport.js        # Passport.js configuration
├── db/
│   ├── pool.js            # PostgreSQL connection pool
│   ├── queries.js         # Database query functions
│   └── schema.sql         # SQL schema for tables
├── middleware/
│   └── auth.js            # Authentication middleware
├── routes/
│   ├── index.js           # Home page routes
│   ├── auth.js            # Login/signup routes
│   ├── members.js         # Membership routes
│   └── messages.js        # Message CRUD routes
├── validators/
│   └── formValidators.js  # Form validation rules
├── views/
│   ├── partials/          # Header and footer
│   ├── index.ejs          # Home page
│   ├── signup.ejs         # Registration form
│   ├── login.ejs          # Login form
│   ├── join-club.ejs      # Membership passcode page
│   ├── become-admin.ejs   # Admin passcode page
│   ├── new-message.ejs    # Create message form
│   └── error.ejs          # Error page
└── public/
    └── css/               # Static assets
```

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/YOUR_USERNAME/clubhouse-app.git
   cd clubhouse-app
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a PostgreSQL database
   ```sql
   CREATE DATABASE clubhouse_db;
   ```

4. Run the schema to create tables
   ```bash
   psql -U postgres -d clubhouse_db -f db/schema.sql
   ```

5. Create a `.env` file in the root directory
   ```env
   NODE_ENV=development
   PORT=3000

   DB_PORT=5432
   DB_HOST=localhost
   DB_USER=your_db_username
   DB_DATABASE=clubhouse_db
   DB_PASSWORD=your_db_password

   SESSION_SECRET=your_session_secret

   CLUB_PASSCODE=your_club_passcode
   ADMIN_PASSCODE=your_admin_passcode
   ```

6. Start the application
   ```bash
   npm start
   ```

7. Visit `http://localhost:3000`

## Usage

1. **Register** a new account
2. **Login** with your credentials
3. **Join the Club** by entering the secret passcode to become a member
4. **Write Messages** that other users can see
5. **Become Admin** to gain message deletion privileges

## License

ISC
