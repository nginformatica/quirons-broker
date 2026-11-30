import * as t from 'io-ts'

import { datetime, nullable } from '../../custom-types'

const mutableFields = {
    /** 0 to 100. */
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
        /** Record id in the ERP. Unique per branch. Immutable. */
        id: t.string,
        companyId: t.string,
        branchId: t.string,
        /** Employee id (TTalk Employee.id) or registration number. Immutable. */
        employeeId: t.string,
        /** Customer id in the ERP. Immutable. */
        customerId: t.string,
        ...mutableFields
    }),
    t.partial({
        ...endDate,
        /** Department code in the ERP, stored as sent. Immutable. */
        departmentId: t.string,
        /** Occupation code in the ERP, stored as sent. Immutable. */
        occupationId: t.string
    })
])
export type CustomerAllocation = t.TypeOf<typeof CustomerAllocation>

/**
 * Partial update: only the mutable fields; `id` comes from the request.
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
 * Stored record as answered by the backend.
 */
export const CustomerAllocationRecord = t.intersection([
    CustomerAllocation,
    t.partial({
        /** True when the upsert inserted the record (POST answers 201). */
        created: t.boolean
    })
])
export type CustomerAllocationRecord = t.TypeOf<typeof CustomerAllocationRecord>
