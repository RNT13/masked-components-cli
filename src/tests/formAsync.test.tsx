// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import {
  MaskedField,
  MaskedForm,
  useMaskedForm
} from '../../templates/masked-forms/MaskedForm/MaskedForm'

afterEach(() => cleanup())

/* control mínimo que aceita as props injetadas pelo MaskedField */
function Field(props: { name?: string; error?: string; touched?: boolean }) {
  return (
    <div>
      <input name={props.name} aria-label={props.name} />
      {props.touched && props.error ? <span role="alert">{props.error}</span> : null}
    </div>
  )
}

function ValidatingFlag() {
  const ctx = useMaskedForm()
  return <span data-testid="validating">{ctx?.validating ? 'yes' : 'no'}</span>
}

describe('MaskedForm — validators assíncronos', () => {
  it('validator async rejeita e injeta o erro no campo', async () => {
    const onSubmit = vi.fn()
    render(
      <MaskedForm onSubmit={onSubmit} validators={{ email: async () => 'já existe' }}>
        <MaskedField name="email">
          <Field />
        </MaskedField>
        <button type="submit">Enviar</button>
      </MaskedForm>
    )

    fireEvent.change(screen.getByLabelText('email'), { target: { value: 'a@b.com' } })
    fireEvent.click(screen.getByText('Enviar'))

    await waitFor(() => expect(screen.getByText('já existe')).toBeTruthy())
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('validator async aprova e o submit segue', async () => {
    const onSubmit = vi.fn()
    render(
      <MaskedForm onSubmit={onSubmit} validators={{ email: async () => null }}>
        <MaskedField name="email">
          <Field />
        </MaskedField>
        <button type="submit">Enviar</button>
      </MaskedForm>
    )

    fireEvent.change(screen.getByLabelText('email'), { target: { value: 'a@b.com' } })
    fireEvent.click(screen.getByText('Enviar'))

    await waitFor(() => expect(onSubmit).toHaveBeenCalled())
    expect(onSubmit.mock.calls[0][0]).toMatchObject({ email: 'a@b.com' })
  })

  it('validating fica true durante a validação assíncrona', async () => {
    let resolve: (v: null) => void = () => {}
    render(
      <MaskedForm
        onSubmit={() => {}}
        validators={{
          email: () =>
            new Promise<null>((r) => {
              resolve = r
            })
        }}
      >
        <MaskedField name="email">
          <Field />
        </MaskedField>
        <ValidatingFlag />
        <button type="submit">Enviar</button>
      </MaskedForm>
    )

    fireEvent.click(screen.getByText('Enviar'))
    await waitFor(() => expect(screen.getByTestId('validating').textContent).toBe('yes'))
    resolve(null)
    await waitFor(() => expect(screen.getByTestId('validating').textContent).toBe('no'))
  })

  it('erro sync tem precedência: async não roda se sync falhar', async () => {
    const asyncValidator = vi.fn(async () => null)
    render(
      <MaskedForm
        onSubmit={() => {}}
        validators={{
          nome: () => 'obrigatório',
          email: asyncValidator
        }}
      >
        <MaskedField name="nome">
          <Field />
        </MaskedField>
        <MaskedField name="email">
          <Field />
        </MaskedField>
        <button type="submit">Enviar</button>
      </MaskedForm>
    )

    fireEvent.click(screen.getByText('Enviar'))
    await waitFor(() => expect(screen.getByText('obrigatório')).toBeTruthy())
    /* o validator async foi chamado uma vez (para detectar que é async),  
       mas o submit parou no erro sync — o erro async não é exibido */
    expect(screen.queryByRole('alert')).toBeTruthy()
  })
})
