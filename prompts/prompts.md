# Prompts

## Rol
Actúa como **backend engineer senior**.

## Objetivo
Estoy trabajando en una **API REST** y necesito implementar **dos nuevos endpoints** para gestionar candidatos en una vista tipo **kanban** dentro de un proceso de selección.

---

## Contexto del dominio

Existen las siguientes entidades/tablas:

- **candidate**  
  Información básica del candidato (`id`, `firstName`, `lastName`, etc.)

- **position**  
  Vacante o posición abierta.

- **application**  
  Relación entre `candidate` y `position`.  
  Contiene:
  - `current_interview_step`

- **interview**  
  Entrevistas realizadas a un candidato dentro de una aplicación.  
  Contiene:
  - `score` (numérico)

📌 Un candidato puede tener **múltiples entrevistas** asociadas a una aplicación.

---

## Endpoint 1

### `GET /positions/:id/candidates`

Devuelve todos los candidatos que están en proceso para una posición específica.

### Response esperado (por candidato)

- `candidateId`
- `fullName`  
  Concatenación de `firstName` + `lastName` desde `candidate`
- `currentInterviewStep`  
  Obtenido desde `application`
- `averageScore`  
  Promedio de los `score` de todas sus entrevistas  
  - Si no tiene entrevistas, devolver `null` o `0`

### Requisitos técnicos

- Usar **joins eficientes** (evitar N+1)
- Calcular el promedio en backend (query SQL u ORM)
- Response pensado para un **frontend tipo kanban**

---

## Endpoint 2

### `PUT /candidates/:id/stage`

Actualiza la etapa actual del proceso de entrevista de un candidato.

### Detalles

- El candidato se identifica por `candidateId`
- El body recibe:
  - `currentInterviewStep`
- Validar que el candidato tenga una **application activa**
- Retornar la **application actualizada**

---

## Consideraciones técnicas

- Seguir principios **REST**
- Código **limpio y legible**
- Manejo básico de errores:
  - `404` si no existe el recurso
  - `400` si el input es inválido
- Asumir stack backend moderno:
  - **Node.js**
  - **TypeScript**
  - ORM tipo **Prisma / TypeORM / Sequelize** (o equivalente)

---

## Entregables esperados

Generar:

1. Lógica del **controlador**
2. Lógica del **servicio** (si aplica)
3. Ejemplos de **queries** o uso del ORM
4. Ejemplos de **request / response JSON**
