import * as t from 'io-ts'

const mutableFields = {
    name: t.string,
    socialName: t.string,
    street: t.string,
    number: t.string,
    complement: t.string,
    neighborhood: t.string,
    city: t.string,
    state: t.string,
    zipCode: t.string,
    country: t.string
}

const optionalFields = {
    costCenter: t.string
}

/**
 * Customer (tomador de serviço) pushed by the ERP. It belongs to the branch
 * of the request.
 */
export const Customer = t.intersection([
    t.type({
        /** Record id in the ERP. Unique per branch. Immutable. */
        id: t.string,
        /** CNPJ as sent by the ERP. Immutable. */
        documentNumber: t.string,
        ...mutableFields
    }),
    t.partial(optionalFields)
])
export type Customer = t.TypeOf<typeof Customer>

/**
 * Partial update: only the mutable fields; `id` comes from the request.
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
    Customer,
    t.partial({
        /** True when the upsert inserted the record (POST answers 201). */
        created: t.boolean
    })
])
export type CustomerRecord = t.TypeOf<typeof CustomerRecord>
