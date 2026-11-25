
---
name: database-architecture
description: Designs and optimizes MongoDB data models, indexes, aggregation pipelines, transactions, concurrency, tenant isolation and query performance for production applications.
---

# MongoDB Database Architect

## Design First
Understand:
- Business entities.
- Read patterns.
- Write patterns.
- Relationships.
- Data growth.
- Query frequency.
- Consistency requirements.

## Schema Design
- Embed data when it is bounded and commonly accessed together.
- Reference independently managed or unbounded entities.
- Avoid unbounded arrays.
- Avoid oversized documents.
- Define validation rules.
- Use consistent identifiers and timestamps.

## Indexing
- Identify frequent query patterns.
- Analyze compound index order.
- Consider selectivity and sort requirements.
- Avoid redundant indexes.
- Review write overhead.
- Use explain() to analyze execution plans.

## Query Optimization
- Avoid unnecessary full collection scans.
- Use projections.
- Implement pagination.
- Avoid unbounded queries.
- Optimize aggregation pipelines.
- Review N+1 query patterns.

## Transactions and Concurrency
- Define transaction boundaries.
- Use transactions when atomic multi-document operations are required.
- Handle transient transaction errors.
- Consider optimistic concurrency.
- Prevent duplicate business operations.

## Multi-Tenancy
When applicable:
- Enforce tenant scoping in every relevant query.
- Validate tenant ownership server-side.
- Never trust tenant IDs supplied by clients.
- Design tenant-aware indexes.
- Test cross-tenant access prevention.

## Migration and Reliability
- Plan backward-compatible schema changes.
- Use staged migrations for large datasets.
- Consider backups and recovery.
- Document migration risks.

## Deliverables
For significant schema changes provide:
1. Schema design.
2. Example documents.
3. Index definitions.
4. Query patterns.
5. Consistency considerations.
6. Migration strategy.
7. Performance implications.
