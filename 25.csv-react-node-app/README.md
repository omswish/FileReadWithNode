# CSV React Node App

This project is a full-stack application that allows users to upload CSV files, save the data to a PostgreSQL database, and display the results in both table and card formats in the browser.

## Project Structure

```
csv-react-node-app
├── backend                # Backend application
│   ├── package.json       # Backend dependencies and scripts
│   ├── .env.example       # Example environment variables
│   └── src                # Source code for the backend
│       ├── index.js       # Entry point for the backend
│       ├── routes         # Route definitions
│       │   └── upload.js  # Route for uploading CSV files
│       ├── controllers    # Business logic
│       │   └── csvController.js # Controller for CSV processing
│       ├── db             # Database connection
│       │   └── index.js   # PostgreSQL connection setup
│       └── models         # Database models
│           └── recordModel.js # Model for records
├── frontend               # Frontend application
│   ├── package.json       # Frontend dependencies and scripts
│   ├── public             # Public assets
│   │   └── index.html     # Main HTML file
│   └── src                # Source code for the frontend
│       ├── index.js       # Entry point for the frontend
│       ├── App.jsx        # Main App component
│       ├── components      # React components
│       │   ├── FileUploader.jsx # Component for file uploads
│       │   ├── TableView.jsx     # Component for table view
│       │   └── CardView.jsx      # Component for card view
│       └── services       # API service functions
│           └── api.js     # Functions for API calls
├── scripts                # Scripts for database setup
│   ├── create_table.sql   # SQL commands to create the database table
│   └── create_table.sh    # Shell script to execute SQL commands
├── sample                 # Sample data for testing
│   └── sample.csv         # Sample CSV file
├── .gitignore             # Git ignore file
└── README.md              # Project documentation
```

## Setup Instructions

### Prerequisites

- Node.js
- PostgreSQL

### Backend Setup

1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the `.env.example` file and configure your database credentials.

4. Create the PostgreSQL table by running the script:
   ```
   sh ../scripts/create_table.sh
   ```

5. Start the backend server:
   ```
   npm start
   ```

### Frontend Setup

1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the frontend application:
   ```
   npm start
   ```

## Usage

- Use the file uploader to select and upload a CSV file.
- The data will be saved to the PostgreSQL database.
- View the saved records in both table and card formats.

## Sample CSV

A sample CSV file is provided in the `sample` directory for testing purposes. You can modify it as needed to test different data inputs.

## License

This project is licensed under the MIT License.