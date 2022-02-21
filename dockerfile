# pull official base image
FROM node:15.13-alpine

# set working directory
WORKDIR /Unicard


# install app dependencies
#copies package.json and package-lock.json to Docker environment
COPY package.json ./

# Installs all node packages
RUN npm install 


# Copies everything over to Docker environment
COPY . .
RUN npm run build
