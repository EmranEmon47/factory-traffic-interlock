# Phase 1 architecture

The web and API are independent applications. `packages/domain` has no framework or persistence dependencies. `packages/database` owns the Prisma schema and reusable client; routes should access persistence through the API layer rather than putting database calls in domain code. Configuration is read from environment variables. Phase 1 includes only a connectivity record in the database.
