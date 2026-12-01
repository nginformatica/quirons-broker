import * as t from 'io-ts'

import { datetime, nullable } from '../../custom-types'

const identityFields = {
    /** Record id in the ERP. Unique per branch. Immutable. */
    id: t.string,
    /** CNPJ, with or without mask. Stored without mask. Immutable. */
    documentNumber: t.string
}

const mutableFields = {
    name: t.string,
    socialName: t.string,
    street: t.string,
    number: t.string,
    neighborhood: t.string,
    city: t.string,
    state: t.string,
    zipCode: t.string,
    country: t.string
}

const optionalFields = {
    complement: t.string,
    /** Cost center code in the ERP: linked when it exists, created otherwise. */
    costCenter: t.string,
    /** Only used when the cost center is created. */
    costCenterDescription: t.string
}

/**
 * Customer (tomador de serviço) pushed by the ERP. It belongs to the branch
 * of the request.
 */
export const Customer = t.intersection([
    t.type({
        ...identityFields,
        ...mutableFields
    }),
    t.partial(optionalFields)
])
export type Customer = t.TypeOf<typeof Customer>

/**
 * Partial update: only the mutable fields; `id` comes from the route.
 */
export const CustomerUpdate = t.intersection([
    t.type({
        id: t.string
    }),
    t.partial({
        ...mutableFields,
        ...optionalFields
    })
])
export type CustomerUpdate = t.TypeOf<typeof CustomerUpdate>

/**
 * Stored record as answered by the backend.
 */
export const CustomerRecord = t.intersection([
    t.type({
        ...identityFields,
        ...mutableFields,
        complement: nullable(t.string),
        costCenter: nullable(t.string),
        createdAt: datetime,
        updatedAt: datetime
    }),
    t.partial({
        /** True when the upsert inserted the record (POST answers 201). */
        created: t.boolean
    })
])
export type CustomerRecord = t.TypeOf<typeof CustomerRecord>

export const CustomerPage = t.type({
    items: t.array(CustomerRecord),
    page: t.number,
    pageSize: t.number,
    total: t.number,
    hasNext: t.boolean
})
export type CustomerPage = t.TypeOf<typeof CustomerPage>
