import { useState } from 'react'
import { registerUser } from './services/userRegistrationApi'

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
}

const capabilities = [
  {
    title: 'Arquitectura escalable',
    description:
      'Separación por capas para evolucionar de almacenamiento en memoria a persistencia real sin reescribir la lógica de negocio.',
  },
  {
    title: 'Validación centralizada',
    description:
      'Reglas de registro aplicadas en backend para evitar duplicidad de lógica y reducir inconsistencias entre canales.',
  },
  {
    title: 'Preparado para crecimiento',
    description:
      'La solución deja el camino listo para JWT, EF Core, colas de eventos y observabilidad estructurada.',
  },
]

function App() {
  const [form, setForm] = useState(initialForm)
  const [result, setResult] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult(null)

    try {
      const response = await registerUser(form)
      setResult({
        type: 'success',
        title: 'Usuario registrado',
        message: `Se creó el usuario ${response.fullName} con el correo ${response.email}.`,
      })
      setForm(initialForm)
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

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(20,184,166,0.24),_transparent_35%),linear-gradient(180deg,#f8fafc_0%,#ecfeff_45%,#ecfccb_100%)] text-slate-900">
      <main className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center gap-10 px-6 py-10 lg:flex-row lg:items-center lg:px-10">
        <section className="max-w-2xl space-y-8">
          <div className="inline-flex items-center rounded-full border border-white/70 bg-white/75 px-4 py-2 text-sm font-medium tracking-[0.18em] text-teal-700 uppercase shadow-sm backdrop-blur">
            Sistema de registro de usuarios
          </div>

          <div className="space-y-6">
            <h1 className="max-w-xl font-['Space_Grotesk'] text-5xl leading-tight font-semibold tracking-tight text-slate-950 md:text-6xl">
              Base moderna para altas de usuarios con React y .NET 9
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-700">
              El frontend prioriza claridad operativa y el backend encapsula la lógica
              de registro en capas limpias para soportar evolución funcional sin
              degradar mantenibilidad.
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
                Alta inicial
              </p>
              <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-semibold text-slate-950">
                Crear cuenta
              </h2>
            </div>
            <div className="rounded-2xl bg-slate-950 px-4 py-3 text-right text-xs text-slate-50">
              <p className="font-semibold">API</p>
              <p>`/api/users/register`</p>
            </div>
          </div>

          <form className="space-y-5" onSubmit={onSubmit}>
            <div className="grid gap-5 md:grid-cols-2">
              <Field
                id="firstName"
                label="Nombre"
                name="firstName"
                value={form.firstName}
                onChange={onChange}
                placeholder="Marco"
              />
              <Field
                id="lastName"
                label="Apellido"
                name="lastName"
                value={form.lastName}
                onChange={onChange}
                placeholder="Villegas"
              />
            </div>

            <Field
              id="email"
              label="Correo electrónico"
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              placeholder="usuario@empresa.com"
            />

            <Field
              id="password"
              label="Contraseña"
              name="password"
              type="password"
              value={form.password}
              onChange={onChange}
              placeholder="Mínimo 8 caracteres"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-2xl bg-slate-950 px-5 py-4 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {isSubmitting ? 'Registrando usuario...' : 'Registrar usuario'}
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
            <p className="font-semibold text-slate-800">Criterios base</p>
            <p className="mt-2">
              Nombre y apellido obligatorios, correo válido, contraseña mínima de 8
              caracteres y unicidad de correo garantizada por backend.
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
