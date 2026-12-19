# Umoja Community API

## Overview

Umoja Community is a backend application built with NestJS and TypeScript. It provides API endpoints for creating, retrieving, and searching communities.

The project is part of the Week 1 software engineering assignment.

## Technologies Used

- Node.js
- NestJS
- TypeScript
- Jest
- Git and GitHub

## Project Structure

```text
umoja-community/
├── docs/
│   └── design.md
├── src/
│   ├── core/
│   │   └── communities/
│   │       ├── communities.controller.ts
│   │       ├── communities.module.ts
│   │       ├── communities.service.ts
│   │       ├── community.interface.ts
│   │       └── communities.controller.spec.ts
│   ├── app.module.ts
│   └── main.ts
├── test/
├── package.json
└── README.md
```

## Features

- Retrieve all communities.
- Search communities by name.
- Retrieve a community using its ID.
- Create new communities.
- Handle requests for communities that do not exist using HTTP 404.

## API Endpoints

All endpoints use the `/api` prefix.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/communities` | Retrieve all communities |
| GET | `/api/communities?search=umoja` | Search communities |
| GET | `/api/communities/:id` | Retrieve one community |
| POST | `/api/communities` | Create a community |

## Installation

Clone the repository and install dependencies:

```bash
npm install
```

## Running the Application

Start the development server:

```bash
npm run start:dev
```

The application runs at:

`http://localhost:3000`

## Running Tests

Run automated tests using:

```bash
npm test
```

## Storage

The application currently uses an in-memory array to store community information. Data is lost when the server restarts.

MongoDB is planned for a future development phase.

## Design Documentation

See `docs/design.md` for the user stories, roles, entities, relationships, API design, and storage strategy.

## Author

Quinter Moraa Ondoro

GitHub: [quintermoraa63-netizen](https://github.com/quintermoraa63-netizen)