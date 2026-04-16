import { useState } from 'react'
import { registerUser, requestPasswordRecovery } from './services/userRegistrationApi'

const initialRegisterForm = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
}

const initialRecoveryForm = {
  email: '',
}

const capabilities = [
  {
    title: 'Arquitectura escalable',
    description:
      'Separacion por capas para evolucionar de almacenamiento en memoria a persistencia real sin reescribir la logica de negocio.',
  },
  {
    title: 'Validacion centralizada',
    description:
      'Reglas de registro y recuperacion aplicadas en backend para evitar duplicidad de logica y reducir inconsistencias.',
  },
  {
    title: 'Preparado para crecimiento',
    description:
      'La solucion deja el camino listo para JWT, EF Core, colas de eventos y observabilidad estructurada.',
  },
]

function App() {
  const [mode, setMode] = useState('register')
  const [registerForm, setRegisterForm] = useState(initialRegisterForm)
  const [recoveryForm, setRecoveryForm] = useState(initialRecoveryForm)
  const [result, setResult] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onRegisterChange = (event) => {
    const { name, value } = event.target
    setRegisterForm((current) => ({ ...current, [name]: value }))
  }

  const onRecoveryChange = (event) => {
    const { name, value } = event.target
    setRecoveryForm((current) => ({ ...current, [name]: value }))
  }

  const onRegisterSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult(null)

    try {
      const response = await registerUser(registerForm)
      setResult({
        type: 'success',
        title: 'Usuario registrado',
        message: `Se creo el usuario ${response.fullName} con el correo ${response.email}.`,
      })
      setRegisterForm(initialRegisterForm)
    } catch (error) {
      setResult({
        type: 'error',
        title: 'No fue posible registrar el usuario',
        message: error.message,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const onRecoverySubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult(null)

    try {
      const response = await requestPasswordRecovery(recoveryForm)
      setResult({
        type: 'success',
        title: 'Solicitud enviada',
        message: response.message,
      })
      setRecoveryForm(initialRecoveryForm)
    } catch (error) {
      setResult({
        type: 'error',
        title: 'No fue posible procesar la recuperacion',
        message: error.message,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(20,184,166,0.24),_transparent_35%),linear-gradient(180deg,#f8fafc_0%,#ecfeff_45%,#ecfccb_100%)] text-slate-900">
      <main className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center gap-10 px-6 py-10 lg:flex-row lg:items-center lg:px-10">
        <section className="max-w-2xl space-y-8">
          <div className="inline-flex items-center rounded-full border border-white/70 bg-white/75 px-4 py-2 text-sm font-medium tracking-[0.18em] text-teal-700 uppercase shadow-sm backdrop-blur">
            Sistema de registro de usuarios
          </div>

          <div className="space-y-6">
            <h1 className="max-w-xl font-['Space_Grotesk'] text-5xl leading-tight font-semibold tracking-tight text-slate-950 md:text-6xl">
              Plataforma de acceso con registro y recuperacion de contrasena
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-700">
              El frontend centraliza las interacciones del usuario y el backend mantiene
              los casos de uso aislados para soportar evolucion funcional sin degradar la
              mantenibilidad.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {capabilities.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur"
              >
                <h2 className="mb-3 font-['Space_Grotesk'] text-lg font-semibold text-slate-950">
                  {item.title}
                </h2>
                <p className="text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="w-full max-w-xl rounded-[2rem] border border-slate-200/80 bg-white/90 p-7 shadow-[0_30px_100px_rgba(15,23,42,0.12)] backdrop-blur md:p-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
                {mode === 'register' ? 'Alta inicial' : 'Recuperacion'}
              </p>
              <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-semibold text-slate-950">
                {mode === 'register' ? 'Crear cuenta' : 'Recuperar contrasena'}
              </h2>
            </div>
            <div className="rounded-2xl bg-slate-950 px-4 py-3 text-right text-xs text-slate-50">
              <p className="font-semibold">API</p>
              <p>{mode === 'register' ? '/api/users/register' : '/api/users/recover-password'}</p>
            </div>
          </div>

          <div className="mb-6 grid grid-cols-2 rounded-2xl bg-slate-100 p-1">
            <ModeButton
              active={mode === 'register'}
              onClick={() => {
                setMode('register')
                setResult(null)
              }}
            >
              Crear cuenta
            </ModeButton>
            <ModeButton
              active={mode === 'recover'}
              onClick={() => {
                setMode('recover')
                setResult(null)
              }}
            >
              Recuperar contrasena
            </ModeButton>
          </div>

          {mode === 'register' ? (
            <form className="space-y-5" onSubmit={onRegisterSubmit}>
              <div className="grid gap-5 md:grid-cols-2">
                <Field
                  id="firstName"
                  label="Nombre"
                  name="firstName"
                  value={registerForm.firstName}
                  onChange={onRegisterChange}
                  placeholder="Marco"
                />
                <Field
                  id="lastName"
                  label="Apellido"
                  name="lastName"
                  value={registerForm.lastName}
                  onChange={onRegisterChange}
                  placeholder="Villegas"
                />
              </div>

              <Field
                id="register-email"
                label="Correo electronico"
                name="email"
                type="email"
                value={registerForm.email}
                onChange={onRegisterChange}
                placeholder="usuario@empresa.com"
              />

              <Field
                id="password"
                label="Contrasena"
                name="password"
                type="password"
                value={registerForm.password}
                onChange={onRegisterChange}
                placeholder="Minimo 8 caracteres"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-2xl bg-slate-950 px-5 py-4 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {isSubmitting ? 'Registrando usuario...' : 'Registrar usuario'}
              </button>
            </form>
          ) : (
            <form className="space-y-5" onSubmit={onRecoverySubmit}>
              <Field
                id="recovery-email"
                label="Correo electronico"
                name="email"
                type="email"
                value={recoveryForm.email}
                onChange={onRecoveryChange}
                placeholder="usuario@empresa.com"
              />

              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
                Si la cuenta existe, el sistema procesara la solicitud sin revelar si el
                correo esta registrado.
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-2xl bg-slate-950 px-5 py-4 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {isSubmitting ? 'Procesando solicitud...' : 'Enviar recuperacion'}
              </button>
            </form>
          )}

          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
            <p className="font-semibold text-slate-800">Criterios base</p>
            <p className="mt-2">
              {mode === 'register'
                ? 'Nombre y apellido obligatorios, correo valido, contrasena minima de 8 caracteres y unicidad de correo garantizada por backend.'
                : 'La recuperacion valida el formato del correo y responde de forma generica para no exponer existencia de cuentas.'}
            </p>
          </div>

          {result && (
            <div
              className={`mt-6 rounded-2xl border px-4 py-4 ${
                result.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-rose-200 bg-rose-50 text-rose-900'
              }`}
            >
              <p className="font-semibold">{result.title}</p>
              <p className="mt-1 text-sm">{result.message}</p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

function ModeButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
        active ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-500'
      }`}
    >
      {children}
    </button>
  )
}

function Field({ id, label, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-800">{label}</span>
      <input
        id={id}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
        {...props}
        required
      />
    </label>
  )
}

export default App
