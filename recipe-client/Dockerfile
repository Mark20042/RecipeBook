# 1. Use the official Node.js image (lightweight version)
FROM node:22-alpine

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy package files first (for better caching)
COPY package.json package-lock.json ./

# 4. Install dependencies
RUN npm install

# 5. Copy the rest of the app code
COPY . .

# 6. Expose the default Vite port
EXPOSE 5173

# 7. Start the app
# IMPORTANT: We add '--host' so the container exposes the port to your computer
CMD ["npm", "run", "dev", "--", "--host"]