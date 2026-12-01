import * as t from 'io-ts'

import { datetime, nullable } from '../../custom-types'

const identityFields = {
    /** Record id in the ERP. Unique per branch. Immutable. */
    id: t.string,
    /** Employee id (TTalk Employee.id) or registration number. Immutable. */
    employeeId: t.string,
    /** Customer id in the ERP. Immutable. */
    customerId: t.string
}

const mutableFields = {
    /** 0 to 100, up to 2 decimal places. */
    percentage: t.number,
    startDate: datetime
}

const endDate = {
    /** Null or absent = still in force. Must be >= startDate. */
    endDate: nullable(datetime)
}

/**
 * Allocation (rateio) of an employee to a customer, pushed by the ERP. It
 * belongs to the branch of the request.
 */
export const CustomerAllocation = t.intersection([
    t.type({
        ...identityFields,
        /** Must match the request scope; not stored. */
        companyId: t.string,
        branchId: t.string,
        ...mutableFields
    }),
    t.partial({
        ...endDate,
        /** Department code in the ERP: linked when it exists, created otherwise. */
        departmentId: t.string,
        /** Only used when the department is created. */
        departmentDescription: t.string,
        /** Occupation code in the ERP: linked when it exists, created otherwise. */
        occupationId: t.string,
        /** Only used when the occupation is created. */
        occupationDescription: t.string
    })
])
export type CustomerAllocation = t.TypeOf<typeof CustomerAllocation>

/**
 * Partial update: only the mutable fields; `id` comes from the route.
 */
export const CustomerAllocationUpdate = t.intersection([
    t.type({
        id: t.string
    }),
    t.partial({
        ...mutableFields,
        ...endDate
    })
])
export type CustomerAllocationUpdate = t.TypeOf<typeof CustomerAllocationUpdate>

/**
 * Stored record as answered by the backend. `companyId` and `branchId` are
 * not stored: the broker answers the ones of the request.
 */
export const CustomerAllocationRecord = t.intersection([
    t.type({
        ...identityFields,
        ...mutableFields,
        endDate: nullable(datetime),
        departmentId: nullable(t.string),
        departmentDescription: nullable(t.string),
        occupationId: nullable(t.string),
        occupationDescription: nullable(t.string),
        createdAt: datetime,
        updatedAt: datetime
    }),
    t.partial({
        /** True when the upsert inserted the record (POST answers 201). */
        created: t.boolean
    })
])
export type CustomerAllocationRecord = t.TypeOf<typeof CustomerAllocationRecord>

export const CustomerAllocationPage = t.type({
    items: t.array(CustomerAllocationRecord),
    page: t.number,
    pageSize: t.number,
    total: t.number,
    hasNext: t.boolean
})
export type CustomerAllocationPage = t.TypeOf<typeof CustomerAllocationPage>
