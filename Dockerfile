# Imagen base con Node.js (versión ligera)
FROM node:22-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Copiar el código de la app al contenedor
COPY app.js .

# Puerto que usa la app
EXPOSE 3000

# Comando para iniciar la app
CMD ["node", "app.js"]