# get latest nodejs version
FROM node:lts

# Create app directory
WORKDIR /usr/src/app

# Copy the rest of the app
COPY . .

# Install dependencies
RUN npm install

# Expose the application port
EXPOSE 3000

# Run the app (make sure the filename matches your code, e.g., app.js)
CMD ["node", "index.js"]
