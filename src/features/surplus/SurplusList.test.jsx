// Feature: Surplus food share · owner 2427845
// Unit tests for SurplusList covering student claiming and vendor management controls.

import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import SurplusList from './SurplusList.jsx'

const sampleItems = [
  {
    id: 's1',
    shopId: '2427845-richiamo-coffee',
    shopName: 'Richiamo Coffee IIUM',
    itemName: 'Nasi Lemak Ayam Rendang',
    price: 0,
    quantityLeft: 3,
    pickupBefore: '9:30 pm',
    status: 'open',
    claimedBy: [],
  },
  {
    id: 's2',
    shopId: '2428591-kafe-mahallah-iman',
    shopName: 'Kafe Mahallah IMAN',
    itemName: 'Mee Goreng Mamak',
    price: 3.0,
    quantityLeft: 2,
    pickupBefore: '9:45 pm',
    status: 'open',
    claimedBy: ['student-1'],
  },
]

describe('SurplusList', () => {
  it('shows free and discounted items and lets a student claim once', () => {
    const onClaim = vi.fn()

    render(
      <MemoryRouter>
        <SurplusList
          items={sampleItems}
          user={{ uid: 'student-1' }}
          canManage={() => false}
          showShopLink
          onClaim={onClaim}
        />
      </MemoryRouter>,
    )

    expect(screen.getByText('Free for Asnaf')).toBeInTheDocument()
    expect(screen.getByText('RM 3.00')).toBeInTheDocument()
    expect(screen.getByText('Claimed by you')).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: 'Claim 1 portion' }))
    expect(onClaim).toHaveBeenCalledWith(sampleItems[0])
  })

  it('shows close and delete buttons only for the shop owner', () => {
    const onToggleStatus = vi.fn()
    const onDelete = vi.fn()

    render(
      <MemoryRouter>
        <SurplusList
          items={[sampleItems[0]]}
          user={{ uid: 'vendor-1' }}
          canManage={(item) => item.shopId === '2427845-richiamo-coffee'}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
        />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Mark closed' }))
    expect(onToggleStatus).toHaveBeenCalledWith(sampleItems[0], 'closed')

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(onDelete).toHaveBeenCalledWith(sampleItems[0])
  })
})
