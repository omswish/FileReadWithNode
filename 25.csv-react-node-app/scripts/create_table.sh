#!/bin/bash

# Prompt for PostgreSQL credentials
read -p "Enter PostgreSQL username: " USERNAME
read -sp "Enter PostgreSQL password: " PASSWORD
echo
read -p "Enter database name: " DBNAME

# Execute the SQL script to create the table
PGPASSWORD=$PASSWORD psql -U $USERNAME -d $DBNAME -f ../scripts/create_table.sql

echo "Table created successfully."