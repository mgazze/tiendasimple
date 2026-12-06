# Imagen base: Node.js LTS en su variante liviana
FROM node:24-alpine

WORKDIR /app

# Primero solo los archivos de dependencias: Docker reutiliza esta capa
# mientras package.json y package-lock.json no cambien.
COPY package*.json ./
RUN npm ci --omit=dev

# Después el código de la aplicación
COPY . .

# Render define PORT; 3000 es el valor por defecto
ENV PORT=3000
EXPOSE 3000

CMD ["node", "index.js"]
