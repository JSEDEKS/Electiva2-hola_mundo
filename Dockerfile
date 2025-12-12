# Imagen base de Node
FROM node:18

# Crear carpeta de la app dentro del contenedor
WORKDIR /app

# Copiar los archivos package.json y package-lock.json si existe
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el resto del proyecto
COPY . .

# Exponer el puerto que usa la app
EXPOSE 3000

# Comando para ejecutar el servidor
CMD [ "npm", "start" ]
