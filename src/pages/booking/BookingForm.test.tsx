import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import BookingForm from './BookingForm'

const TODAY = new Date(2030, 0, 15)
const TIMES = ['17:00', '18:30', '19:00']

function setup(overrides: Partial<Parameters<typeof BookingForm>[0]> = {}) {
  const props = {
    availableTimes: TIMES,
    onDateChange: vi.fn(),
    onSubmit: vi.fn().mockResolvedValue(true),
    today: TODAY,
    ...overrides,
  }
  render(<BookingForm {...props} />)
  return { ...props, user: userEvent.setup() }
}

const submitButton = () => screen.getByRole('button', { name: /reserve a table/i })

describe('BookingForm', () => {
  it('renders both steps and their fields', () => {
    setup()
    expect(screen.getByRole('heading', { name: 'Your visit' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Your details' })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: /date/i })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: /time/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/full name/i)).toBeRequired()
    expect(screen.getByLabelText(/occasion/i)).toHaveValue('none')
  })

  it('starts disabled and says what is still needed', () => {
    setup()
    expect(submitButton()).toBeDisabled()
    expect(screen.getByText('Still needed: time, name, email, phone.')).toBeInTheDocument()
  })

  it('disables booked time slots', () => {
    setup()
    expect(screen.getByRole('radio', { name: '5:00 PM' })).toBeEnabled()
    expect(screen.getByRole('radio', { name: '5:30 PM, booked' })).toBeDisabled()
  })

  it('validates email on blur', async () => {
    const { user } = setup()
    const email = screen.getByLabelText(/email address/i)
    await user.type(email, 'anna.p@mail')
    expect(screen.queryByText(/enter a valid email/i)).not.toBeInTheDocument()
    await user.tab()
    expect(screen.getByText(/enter a valid email/i)).toBeInTheDocument()
    expect(email).toHaveAttribute('aria-invalid', 'true')
    await user.type(email, '.com')
    expect(screen.queryByText(/enter a valid email/i)).not.toBeInTheDocument()
  })

  it('asks for new times when the date changes', async () => {
    const { user, onDateChange } = setup()
    await user.click(screen.getByRole('radio', { name: /january 17/i }))
    expect(onDateChange).toHaveBeenCalledWith('2030-01-17')
  })

  it('caps guests between 1 and 10', async () => {
    const { user } = setup()
    const fewer = screen.getByRole('button', { name: /fewer guests/i })
    await user.click(fewer)
    expect(screen.getByText('1 guest', { selector: 'output' })).toBeInTheDocument()
    expect(fewer).toBeDisabled()
  })

  it('submits a complete booking', async () => {
    const { user, onSubmit } = setup()
    await user.click(screen.getByRole('radio', { name: '7:00 PM' }))
    await user.click(screen.getByRole('button', { name: /more guests/i }))
    await user.selectOptions(screen.getByLabelText(/occasion/i), 'birthday')
    await user.click(screen.getByRole('radio', { name: 'Outdoor' }))
    await user.type(screen.getByLabelText(/full name/i), 'Anna Papadakis')
    await user.type(screen.getByLabelText(/email address/i), 'anna.p@example.com')
    await user.type(screen.getByLabelText(/phone number/i), '3125550199')

    expect(submitButton()).toBeEnabled()
    await user.click(submitButton())

    expect(onSubmit).toHaveBeenCalledWith({
      date: '2030-01-15',
      time: '19:00',
      guests: 3,
      occasion: 'birthday',
      seating: 'outdoor',
      name: 'Anna Papadakis',
      email: 'anna.p@example.com',
      phone: '3125550199',
      requests: '',
    })
  })

  it('shows an error when the submission fails', async () => {
    const { user } = setup({ onSubmit: vi.fn().mockResolvedValue(false) })
    await user.click(screen.getByRole('radio', { name: '5:00 PM' }))
    await user.type(screen.getByLabelText(/full name/i), 'Anna Papadakis')
    await user.type(screen.getByLabelText(/email address/i), 'anna.p@example.com')
    await user.type(screen.getByLabelText(/phone number/i), '3125550199')
    await user.click(submitButton())
    expect(await screen.findByText(/couldn't complete your booking/i)).toBeInTheDocument()
  })
})
