import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { AuthContext } from '../context/auth-context.js'
import { CartProvider } from '../context/CartProvider.jsx'
import MenuList from './MenuList.jsx'

const sampleItems = [
  { id: '1', name: 'Nasi Lemak', price: 5.5, category: 'Mains', available: true },
  { id: '2', name: 'Teh Tarik', price: 2.0, category: 'Drinks', available: true },
]

describe('MenuList', () => {
  it('renders all items and filters by category', () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={{ user: null, profile: null, loading: false }}>
          <CartProvider>
            <MenuList items={sampleItems} />
          </CartProvider>
        </AuthContext.Provider>
      </MemoryRouter>,
    )

    expect(screen.getByText('Nasi Lemak')).toBeInTheDocument()
    expect(screen.getByText('Teh Tarik')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Drinks' }))
    expect(screen.queryByText('Nasi Lemak')).not.toBeInTheDocument()
    expect(screen.getByText('Teh Tarik')).toBeInTheDocument()
  })
})
