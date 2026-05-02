# blockchain-avanzado  
Proyecto 5

Blockchain API — Node.js (Clean Architecture + Async Mining)

Descripción

Implementación de una blockchain desde cero en Node.js orientada a backend, aplicando:

	- Arquitectura en capas
	- Separación dominio / aplicación / infraestructura
	- Persistencia intercambiable (File / MongoDB)
	- Minado asíncrono con cola
	- Firma criptográfica de transacciones (ECDSA)

Features:
	- Cadena de bloques con validación completa
	- Transacciones firmadas criptográficamente
	- Minado con recompensa
	- Cola de minería no bloqueante
	- Persistencia desacoplada (MongoDB / File)
	- Test end-to-end automatizado

Arquitectura:
	Controller → Service → Domain → Repository

Capas:
	Domain
		Block
		Blockchain
		Transaction
	Services
		BlockchainService
		MiningService
	Infrastructure
		File Repository
		Mongo Repository
	Interface
		Express API (routes + controllers)

Instalación
	npm install

Configuración

Archivo .env:

	PORT=3000
	DB_TYPE=mongo
	MONGO_URI=mongodb://localhost:27017/blockchain

Ejecutar servidor
	node src/server.js
Test End-to-End
	node test/run-e2e.js

Este test:
	Genera wallets
	Mina recompensa
	Crea transacción firmada
	Mina bloque
	Verifica balance final

API Endpoints:
Crear transacción
	http//POST /api/blockchain/transactions
Minar bloque:
	http//POST /api/blockchain/mine
JSON
{
  "address": "wallet_address"
}

Obtener balance
	http//GET /api/blockchain/balance/:address

Obtener blockchain
	http//GET /api/blockchain/chain

Validar blockchain
	http//GET /api/blockchain/validate

Transacciones pendientes
	http// GET /api/blockchain/transactions/pending

Seguridad
	Firmas ECDSA (secp256k1)
	Validación de integridad de bloques
	Validación de transacciones

Decisiones técnicas clave
	Reconstrucción de entidades desde persistencia (fromJSON)
	Separación estricta de responsabilidades
	Uso de cola para evitar bloqueo del event loop durante minería
	Persistencia basada en snapshot del estado

Mejoras futuras
	P2P network (nodos)
	Proof of Stake
	API auth / rate limiting
	WebSocket para eventos de minería
	ockerización


Hoy terminé una implementación de Blockchain desde cero en Node.js orientada a backend.

El foco no fue solo la lógica de bloques, sino la arquitectura:

Separación en capas (controller / service / domain / repository)
Persistencia intercambiable (MongoDB y file)
Minería asíncrona con cola para no bloquear el event loop
Transacciones firmadas con criptografía real (ECDSA)

Además, implementé un test end-to-end que simula el flujo completo:
wallet → transacción → minado → balance.

Fue un proyecto muy interesante porque aparecen problemas reales como:
reconstrucción de objetos desde persistencia, consistencia del estado y manejo de asincronía.

Repo: https://github.com/moriego71/Proyecto5-BlockchainAvanzado.git


Autor: Diego Moreno
(Proyecto desarrollado como práctica profesional para portfolio técnico).



