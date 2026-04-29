import { createSlice } from '@reduxjs/toolkit'

let counter = 3

function genVocNo() {
  return 'V' + String(counter++).padStart(4, '0')
}

const initialVouchers = [
  {
    id: 1,
    vocNo: 'V0001',
    date: '2026-04-01',
    vocType: 'Payment',
    accountHead: 'Cash',
    remarks: 'Opening entry',
    rows: [
      {
        id: 1,
        accountHead: 'Bank',
        narration: 'Transfer',
        billNo: 'B001',
        amt: '5000',
        mode: 'Debit',
        refNo: 'R1',
        tdsApplicable: 'No',
        tdsType: '',
      },
    ],
    totalDr: 5000,
    totalCr: 0,
  },
  {
    id: 2,
    vocNo: 'V0002',
    date: '2026-04-10',
    vocType: 'Received',
    accountHead: 'Sales',
    remarks: 'Sale entry',
    rows: [
      {
        id: 2,
        accountHead: 'Sundry Debtors',
        narration: 'Payment recv',
        billNo: 'B002',
        amt: '12000',
        mode: 'Credit',
        refNo: 'R2',
        tdsApplicable: 'Yes',
        tdsType: '194C',
      },
    ],
    totalDr: 0,
    totalCr: 12000,
  },
]

const voucherSlice = createSlice({
  name: 'voucher',
  initialState: {
    vouchers: initialVouchers,
  },
  reducers: {
    addVoucher: (state, action) => {
      const newVoucher = {
        ...action.payload,
        vocNo: genVocNo(),
        id: Date.now(),
      }
      state.vouchers.push(newVoucher)
    },
    updateVoucher: (state, action) => {
      const index = state.vouchers.findIndex((v) => v.id === action.payload.id)
      if (index !== -1) {
        state.vouchers[index] = action.payload
      }
    },
    deleteVoucher: (state, action) => {
      state.vouchers = state.vouchers.filter((v) => v.id !== action.payload)
    },
  },
})

export const { addVoucher, updateVoucher, deleteVoucher } = voucherSlice.actions
export default voucherSlice.reducer