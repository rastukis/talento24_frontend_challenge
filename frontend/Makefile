APP_NAME=frontend
PORT=5173

help:
	@echo "make install         - Instala las dependencias"
	@echo "make dev             - Inicializa el servidor local"
	@echo "make build           - Compila el proyecto para Producción"


install:
	npm install

dev:
	npm run dev -- --host 0.0.0.0 --port $(PORT)

build:
	npm run build
