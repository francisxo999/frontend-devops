# Etapa 1: Construcción (Builder)
FROM node:22-alpine AS builder
WORKDIR /app

# Copiamos solo los archivos de dependencias primero para aprovechar el caché de Docker
COPY package*.json ./
RUN npm install

# Copiamos el resto del código y construimos la aplicación Vite
COPY . .
RUN npm run build

# Etapa 2: Producción (Servidor Web)
FROM nginx:alpine
# Copiamos los archivos estáticos generados en la etapa 1 a la carpeta pública de Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Exponemos el puerto estándar
EXPOSE 80

# Iniciamos Nginx
CMD ["nginx", "-g", "daemon off;"]