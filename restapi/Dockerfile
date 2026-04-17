FROM debian:bullseye
RUN apt-get update

RUN apt-get install -y curl make g++
# Opción A: Todo en una línea (Recomendado)
RUN curl -sL https://deb.nodesource.com/setup_20.x | bash -

RUN apt-get install -y nodejs
WORKDIR /app
ADD . /app
RUN npm install
EXPOSE 4500
CMD ["node", "index.js"]
