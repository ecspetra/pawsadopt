import type { Request, RequestHandler } from 'express'

type Params = Request['params']
type Query = Request['query']

export type BodyHandler<TBody, TParams = Params> = RequestHandler<
    TParams,
    unknown,
    unknown,
    Query,
    { body: TBody }
>

export type QueryHandler<TQuery, TParams = Params> = RequestHandler<
    TParams,
    unknown,
    unknown,
    Query,
    { query: TQuery }
>
