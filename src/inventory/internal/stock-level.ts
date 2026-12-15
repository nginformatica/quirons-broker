import * as t from 'io-ts'

import * as inventoryUM from '../'
import { datetime, nullable } from '../../custom-types'

/**
 * Our internal model for Item.
 */
export const StockLevel = t.intersection([
    t.type({
        headerErpCompany: t.string,
        headerErpBranch: t.string,
        erpCompany: t.string,
        erpBranch: t.string,
        version: t.string,
        id: t.string,
        erpItem: t.string,
        erpWarehouse: t.string,
        physicalBalance: t.number,
        amoutBooked: t.number,
        erpId: t.string,
        originMessageId: t.string,
        sentBy: t.string
    }),
    t.partial({
        isActive: t.boolean,
        lotNumber: nullable(t.string),
        subLotCode: nullable(t.string),
        address: nullable(t.string),
        created_at: nullable(datetime),
        updated_at: nullable(datetime),
        operation: t.union([
            t.literal('upsert'),
            t.literal('delete'),
            t.literal('Upsert'),
            t.literal('Delete'),
            t.literal('UPSERT'),
            t.literal('DELETE'),
            t.literal('Produto.MovimentacaoEstoque')
        ])
    })
])
export type StockLevel = t.TypeOf<typeof StockLevel>


type ReturnItem = inventoryUM.StockLevelInfo['Content']['ListOfReturnItem'][number]

type StockRow = {
    WarehouseInternalId: string
    CurrentStockAmount: string | number
    BookedStockAmount: string | number
    Address?: string | null
    LotNumber?: string | null
    SubLotCode?: string | null
}

/**
 * One row per warehouse + address + lot + sub-lot. Each warehouse uses the
 * most detailed list the ERP sent for it: address, then lot, then its total.
 */
function detailedStockLevels(
    Header: inventoryUM.StockLevelInfo['Header'],
    item: ReturnItem
): StockLevel[] {
    const addressStock: StockRow[] = Array.isArray(item.ListOfAddressStock)
        ? item.ListOfAddressStock
        : []
    const lotStock: StockRow[] = Array.isArray(item.ListOfLotStock)
        ? item.ListOfLotStock
        : []
    const stockLevel: StockLevel[] = []

    const warehouseStock: StockRow[] = item.ListOfWarehouseStock
    const warehouseIds = [...warehouseStock, ...addressStock, ...lotStock]
        .map(row => row.WarehouseInternalId)
        .filter((id, index, ids) => ids.indexOf(id) === index)

    warehouseIds.forEach(warehouseId => {
        const sameWarehouse = (row: StockRow) =>
            row.WarehouseInternalId === warehouseId
        const byAddress = addressStock.filter(sameWarehouse)
        const byLot = lotStock.filter(sameWarehouse)
        const rows = byAddress.length > 0
            ? byAddress
            : byLot.length > 0 ? byLot : warehouseStock.filter(sameWarehouse)

        rows.forEach(row => {
            stockLevel.push({
                headerErpCompany: Header.CompanyId,
                headerErpBranch: Header.BranchId,
                erpCompany: item.CompanyId || '',
                erpBranch: item.BranchId || '',
                version: Header.Version || '1.000',
                id: '',
                erpId: '',
                erpItem: item.ItemInternalId,
                erpWarehouse: row.WarehouseInternalId,
                // amount_booked is an integer column; the balance is a float.
                amoutBooked: parseInt(`${row.BookedStockAmount}`),
                physicalBalance: parseFloat(`${row.CurrentStockAmount}`),
                lotNumber: row.LotNumber || undefined,
                subLotCode: row.SubLotCode || undefined,
                address: row.Address || undefined,
                operation: Header.Event,
                originMessageId: Header.UUID,
                sentBy: Header.ProductName
            })
        })
    })

    return stockLevel
}

export const Converter = {
    fromInventory(
        data: inventoryUM.StockLevelInfo,
        useLotNumber: boolean,
        useAddressAndSubLot = false
    ): Array<StockLevel> {
        const { Header, Content } = data
        const stockLevel: StockLevel[] = []

        Content.ListOfReturnItem.forEach(item => {
            const { ListOfWarehouseStock, ListOfLotStock } = item

            if (useAddressAndSubLot) {
                stockLevel.push(...detailedStockLevels(Header, item))

                return
            }

            if (
                useLotNumber
                && ListOfLotStock
                && Array.isArray(ListOfLotStock)
                && ListOfLotStock.length > 0
            ) {
                ListOfLotStock.forEach(warehouse => {
                    stockLevel.push({
                        headerErpCompany: Header.CompanyId,
                        headerErpBranch: Header.BranchId,
                        erpCompany: item.CompanyId || '',
                        erpBranch: item.BranchId || '',
                        version: Header.Version || '1.000',
                        id: '',
                        erpId: '',
                        erpItem: item.ItemInternalId,
                        erpWarehouse: warehouse.WarehouseInternalId,
                        amoutBooked: parseInt(
                            `${warehouse.BookedStockAmount}`
                        ),
                        physicalBalance: parseInt(
                            `${warehouse.CurrentStockAmount}`
                        ),
                        lotNumber: warehouse.LotNumber,
                        operation: Header.Event,
                        originMessageId: Header.UUID,
                        sentBy: Header.ProductName
                    })
                })                
            } else {
                ListOfWarehouseStock.forEach(warehouse => {
                    stockLevel.push({
                        headerErpCompany: Header.CompanyId,
                        headerErpBranch: Header.BranchId,
                        erpCompany: item.CompanyId || '',
                        erpBranch: item.BranchId || '',
                        version: Header.Version || '1.000',
                        id: '',
                        erpId: '',
                        erpItem: item.ItemInternalId,
                        erpWarehouse: warehouse.WarehouseInternalId,
                        amoutBooked: parseInt(
                            `${warehouse.BookedStockAmount}`
                        ),
                        physicalBalance: parseInt(
                            `${warehouse.CurrentStockAmount}`
                        ),
                        operation: Header.Event,
                        originMessageId: Header.UUID,
                        sentBy: Header.ProductName
                    })
                })
            }

        })

        return stockLevel
    }
}