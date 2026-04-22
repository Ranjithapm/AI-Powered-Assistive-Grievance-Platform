# Use a base image with both Node.js and Python
FROM nikolaik/python-nodejs:python3.10-nodejs22

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and install Node.js dependencies
COPY package*.json ./
RUN npm install

# Copy Python requirements and install Python dependencies
COPY ml/requirements.txt ml/requirements_lite.txt ./ml/
RUN pip install --no-cache-dir -r ml/requirements.txt
RUN pip install --no-cache-dir -r ml/requirements_lite.txt

# Download Spacy Model (Required for your NER)
RUN python -m spacy download en_core_web_sm

# Copy the rest of the backend code
COPY . .

# Expose the port
EXPOSE 5000

# Start the Node.js server
CMD ["node", "src/server.js"]
