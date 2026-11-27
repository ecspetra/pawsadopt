import type { Request, RequestHandler } from 'express'

type Params = Request['params']
type Query = Request['query']

/** Handler behind `validateBody(schema)`: `res.locals.body` holds the parsed body. */
export type BodyHandler<TBody, TParams = Params> = RequestHandler<
    TParams,
    unknown,
    unknown,
    Query,
    { body: TBody }
>

/** Handler behind `validateQuery(schema)`: `res.locals.query` holds the parsed query. */
export type QueryHandler<TQuery, TParams = Params> = RequestHandler<
    TParams,
    unknown,
    unknown,
    Query,
    { query: TQuery }
>
