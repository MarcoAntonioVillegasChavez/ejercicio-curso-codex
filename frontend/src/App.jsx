import { useEffect, useState } from 'react'
import {
  clearStoredSession,
  createClient,
  createSupplier,
  createUser,
  deleteClient,
  deleteSupplier,
  deleteUser,
  getStoredSession,
  getClients,
  getSuppliers,
  getUsers,
  loginUser,
  persistSession,
  registerUser,
  requestPasswordRecovery,
  updateClient,
  updateSupplier,
  updateUser,
} from './services/userRegistrationApi'

const initialLoginForm = {
  email: '',
  password: '',
}

const initialSelfRegisterForm = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
}

const initialRecoveryForm = {
  email: '',
}

const initialUserCrudForm = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
}

const initialClientForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
}

const initialSupplierForm = {
  companyName: '',
  contactName: '',
  email: '',
  phone: '',
}

const publicSectionMeta = {
  login: {
    eyebrow: 'Acceso',
    title: 'Iniciar sesion',
    endpoint: '/api/users/login',
    description: 'Al iniciar sesion se habilita el menu de administracion dentro del navbar.',
  },
  signup: {
    eyebrow: 'Acceso',
    title: 'Registrarme',
    endpoint: '/api/users/register',
    description: 'Alta publica para crear una cuenta nueva sin alterar el flujo existente.',
  },
  recovery: {
    eyebrow: 'Acceso',
    title: 'Recuperar contrasena',
    endpoint: '/api/users/recover-password',
    description: 'Solicitud segura con respuesta generica para no revelar existencia de cuentas.',
  },
}

const privateSectionMeta = {
  users: {
    eyebrow: 'Administracion',
    title: 'CRUD de usuarios',
    endpoint: '/api/users',
    description: 'Gestion completa de usuarios disponible solo despues del login.',
  },
  clients: {
    eyebrow: 'Administracion',
    title: 'CRUD de clientes',
    endpoint: '/api/clients',
    description: 'Alta, edicion y eliminacion de clientes desde el panel autenticado.',
  },
  suppliers: {
    eyebrow: 'Administracion',
    title: 'CRUD de proveedores',
    endpoint: '/api/suppliers',
    description: 'Gestion completa de proveedores visible unicamente desde el navbar autenticado.',
  },
}

const highlights = [
  {
    title: 'Acceso controlado',
    description: 'Usuarios, clientes y proveedores ya no aparecen hasta que haya una sesion iniciada.',
  },
  {
    title: 'Compatibilidad preservada',
    description: 'Se mantienen intactos los flujos de registro publico y recuperacion de contrasena.',
  },
  {
    title: 'Navegacion clara',
    description: 'El navbar separa accesos publicos de modulos administrativos y reduce errores operativos.',
  },
]

function App() {
  const [activeSection, setActiveSection] = useState('login')
  const [sessionUser, setSessionUser] = useState(() => getStoredSession())
  const [loginForm, setLoginForm] = useState(initialLoginForm)
  const [selfRegisterForm, setSelfRegisterForm] = useState(initialSelfRegisterForm)
  const [recoveryForm, setRecoveryForm] = useState(initialRecoveryForm)
  const [userForm, setUserForm] = useState(initialUserCrudForm)
  const [clientForm, setClientForm] = useState(initialClientForm)
  const [supplierForm, setSupplierForm] = useState(initialSupplierForm)
  const [editingUserId, setEditingUserId] = useState(null)
  const [editingClientId, setEditingClientId] = useState(null)
  const [editingSupplierId, setEditingSupplierId] = useState(null)
  const [users, setUsers] = useState([])
  const [clients, setClients] = useState([])
  const [suppliers, setSuppliers] = useState([])
  const [result, setResult] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoadingCrud, setIsLoadingCrud] = useState(false)

  const sectionMeta = sessionUser
    ? { ...publicSectionMeta, ...privateSectionMeta }
    : publicSectionMeta

  useEffect(() => {
    if (!sessionUser) {
      return
    }

    if (activeSection === 'users') {
      loadUsers()
    }

    if (activeSection === 'clients') {
      loadClients()
    }

    if (activeSection === 'suppliers') {
      loadSuppliers()
    }
  }, [activeSection, sessionUser])

  const onChange = (setter) => (event) => {
    const { name, value } = event.target
    setter((current) => ({ ...current, [name]: value }))
  }

  async function loadUsers() {
    setIsLoadingCrud(true)
    try {
      setUsers(await getUsers())
    } catch (error) {
      setResult({
        type: 'error',
        title: 'No fue posible cargar los usuarios',
        message: error.message,
      })
    } finally {
      setIsLoadingCrud(false)
    }
  }

  async function loadClients() {
    setIsLoadingCrud(true)
    try {
      setClients(await getClients())
    } catch (error) {
      setResult({
        type: 'error',
        title: 'No fue posible cargar los clientes',
        message: error.message,
      })
    } finally {
      setIsLoadingCrud(false)
    }
  }

  async function loadSuppliers() {
    setIsLoadingCrud(true)
    try {
      setSuppliers(await getSuppliers())
    } catch (error) {
      setResult({
        type: 'error',
        title: 'No fue posible cargar los proveedores',
        message: error.message,
      })
    } finally {
      setIsLoadingCrud(false)
    }
  }

  const onLoginSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult(null)

    try {
      const response = await loginUser(loginForm)
      persistSession(response)
      setSessionUser(response)
      setActiveSection('users')
      setLoginForm(initialLoginForm)
      setResult({
        type: 'success',
        title: 'Sesion iniciada',
        message: `Bienvenido ${response.fullName}. Ya puedes usar el menu administrativo.`,
      })
    } catch (error) {
      setResult({
        type: 'error',
        title: 'No fue posible iniciar sesion',
        message: error.message,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const onSelfRegisterSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult(null)

    try {
      const response = await registerUser(selfRegisterForm)
      setResult({
        type: 'success',
        title: 'Registro completado',
        message: `Se creo la cuenta de ${response.fullName}. Ya puedes iniciar sesion.`,
      })
      setSelfRegisterForm(initialSelfRegisterForm)
      setActiveSection('login')
    } catch (error) {
      setResult({
        type: 'error',
        title: 'No fue posible registrarte',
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

  const onUserSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult(null)

    try {
      if (editingUserId) {
        await updateUser(editingUserId, userForm)
        setResult({
          type: 'success',
          title: 'Usuario actualizado',
          message: 'El usuario se actualizo correctamente.',
        })
      } else {
        await createUser(userForm)
        setResult({
          type: 'success',
          title: 'Usuario creado',
          message: 'El usuario se creo correctamente.',
        })
      }

      setUserForm(initialUserCrudForm)
      setEditingUserId(null)
      await loadUsers()
    } catch (error) {
      setResult({
        type: 'error',
        title: 'No fue posible guardar el usuario',
        message: error.message,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const onClientSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult(null)

    try {
      if (editingClientId) {
        await updateClient(editingClientId, clientForm)
        setResult({
          type: 'success',
          title: 'Cliente actualizado',
          message: 'El cliente se actualizo correctamente.',
        })
      } else {
        await createClient(clientForm)
        setResult({
          type: 'success',
          title: 'Cliente creado',
          message: 'El cliente se creo correctamente.',
        })
      }

      setClientForm(initialClientForm)
      setEditingClientId(null)
      await loadClients()
    } catch (error) {
      setResult({
        type: 'error',
        title: 'No fue posible guardar el cliente',
        message: error.message,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const onSupplierSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult(null)

    try {
      if (editingSupplierId) {
        await updateSupplier(editingSupplierId, supplierForm)
        setResult({
          type: 'success',
          title: 'Proveedor actualizado',
          message: 'El proveedor se actualizo correctamente.',
        })
      } else {
        await createSupplier(supplierForm)
        setResult({
          type: 'success',
          title: 'Proveedor creado',
          message: 'El proveedor se creo correctamente.',
        })
      }

      setSupplierForm(initialSupplierForm)
      setEditingSupplierId(null)
      await loadSuppliers()
    } catch (error) {
      setResult({
        type: 'error',
        title: 'No fue posible guardar el proveedor',
        message: error.message,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleUserEdit = (item) => {
    setEditingUserId(item.id)
    setUserForm({
      firstName: item.firstName,
      lastName: item.lastName,
      email: item.email,
      password: '',
    })
  }

  const handleClientEdit = (item) => {
    setEditingClientId(item.id)
    setClientForm({
      firstName: item.firstName,
      lastName: item.lastName,
      email: item.email,
      phone: item.phone,
    })
  }

  const handleSupplierEdit = (item) => {
    setEditingSupplierId(item.id)
    setSupplierForm({
      companyName: item.companyName,
      contactName: item.contactName,
      email: item.email,
      phone: item.phone,
    })
  }

  async function performDelete(action, reload, title) {
    setIsSubmitting(true)
    setResult(null)

    try {
      await action()
      setResult({
        type: 'success',
        title,
        message: 'La operacion se completo correctamente.',
      })
      await reload()
    } catch (error) {
      setResult({
        type: 'error',
        title: 'No fue posible completar la operacion',
        message: error.message,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const logout = () => {
    clearStoredSession()
    setSessionUser(null)
    setActiveSection('login')
    setUsers([])
    setClients([])
    setSuppliers([])
    setEditingUserId(null)
    setEditingClientId(null)
    setEditingSupplierId(null)
    setResult({
      type: 'success',
      title: 'Sesion cerrada',
      message: 'El menu administrativo ya no es visible hasta volver a iniciar sesion.',
    })
  }

  const meta = sectionMeta[activeSection]

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.18),transparent_20%),linear-gradient(180deg,#020602_0%,#040a07_35%,#020202_100%)] text-emerald-100">
      <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-6 py-8 lg:px-10">
        <nav className="flex flex-col gap-4 rounded-[2rem] border border-emerald-500/20 bg-[#041005]/95 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.55)] lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
              FOXHOUND OPS HUB
            </p>
            <h1 className="mt-2 font-['Space_Grotesk'] text-3xl font-semibold text-emerald-100">
              Terminal de comando
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <NavButton active={activeSection === 'login'} onClick={() => setActiveSection('login')}>
              Login
            </NavButton>
            <NavButton active={activeSection === 'signup'} onClick={() => setActiveSection('signup')}>
              Registrarme
            </NavButton>
            <NavButton active={activeSection === 'recovery'} onClick={() => setActiveSection('recovery')}>
              Recuperar
            </NavButton>

            {sessionUser && (
              <>
                <NavButton active={activeSection === 'users'} onClick={() => setActiveSection('users')}>
                  Usuarios
                </NavButton>
                <NavButton active={activeSection === 'clients'} onClick={() => setActiveSection('clients')}>
                  Clientes
                </NavButton>
                <NavButton active={activeSection === 'suppliers'} onClick={() => setActiveSection('suppliers')}>
                  Proveedores
                </NavButton>
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-2xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-500"
                >
                  Cerrar sesion
                </button>
              </>
            )}
          </div>
        </nav>

        {sessionUser ? (
          <section className="space-y-6">
            <section className="rounded-[2rem] border border-emerald-500/15 bg-[#05110a]/95 p-7 shadow-[0_30px_120px_rgba(0,0,0,0.6)] backdrop-blur-md md:p-8">
              <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                    {meta.eyebrow}
                  </p>
                  <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-semibold text-emerald-100 md:text-4xl">
                    {meta.title}
                  </h2>
                  <p className="mt-3 max-w-3xl text-base leading-7 text-emerald-200">
                    {meta.description}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#08160d] px-4 py-3 text-right text-xs text-emerald-100">
                  <p className="font-semibold">API</p>
                  <p>{meta.endpoint}</p>
                </div>
              </div>

              <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-emerald-500/20 bg-[#07170f]/95 px-4 py-4">
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                  Sesion activa
                </span>
                <p className="text-sm font-medium text-emerald-100">{sessionUser.fullName}</p>
                <p className="text-sm text-emerald-300">{sessionUser.email}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-emerald-400">
                  Expira: {formatDateTime(sessionUser.accessTokenExpiresAtUtc)}
                </p>
              </div>

              {activeSection === 'users' && (
                <CrudPanel
                  form={userForm}
                  onChange={onChange(setUserForm)}
                  onSubmit={onUserSubmit}
                  onCancel={() => {
                    setEditingUserId(null)
                    setUserForm(initialUserCrudForm)
                  }}
                  isSubmitting={isSubmitting}
                  editingId={editingUserId}
                  fields={[
                    { label: 'Nombre', name: 'firstName', placeholder: 'Marco' },
                    { label: 'Apellido', name: 'lastName', placeholder: 'Villegas' },
                    { label: 'Correo electronico', name: 'email', type: 'email', placeholder: 'usuario@empresa.com' },
                    { label: 'Contrasena', name: 'password', type: 'password', placeholder: 'Solo llena para crear o cambiar' },
                  ]}
                  items={users}
                  itemTitle={(item) => item.fullName}
                  itemSubtitle={(item) => item.email}
                  itemMeta={(item) => `Alta: ${formatDate(item.createdAtUtc)}`}
                  onEdit={handleUserEdit}
                  onDelete={(id) => performDelete(() => deleteUser(id), loadUsers, 'Usuario eliminado')}
                  isLoading={isLoadingCrud}
                />
              )}

              {activeSection === 'clients' && (
                <CrudPanel
                  form={clientForm}
                  onChange={onChange(setClientForm)}
                  onSubmit={onClientSubmit}
                  onCancel={() => {
                    setEditingClientId(null)
                    setClientForm(initialClientForm)
                  }}
                  isSubmitting={isSubmitting}
                  editingId={editingClientId}
                  fields={[
                    { label: 'Nombre', name: 'firstName', placeholder: 'Ana' },
                    { label: 'Apellido', name: 'lastName', placeholder: 'Lopez' },
                    { label: 'Correo electronico', name: 'email', type: 'email', placeholder: 'cliente@empresa.com' },
                    { label: 'Telefono', name: 'phone', placeholder: '5551234567' },
                  ]}
                  items={clients}
                  itemTitle={(item) => item.fullName}
                  itemSubtitle={(item) => item.email}
                  itemMeta={(item) => item.phone}
                  onEdit={handleClientEdit}
                  onDelete={(id) => performDelete(() => deleteClient(id), loadClients, 'Cliente eliminado')}
                  isLoading={isLoadingCrud}
                />
              )}

              {activeSection === 'suppliers' && (
                <CrudPanel
                  form={supplierForm}
                  onChange={onChange(setSupplierForm)}
                  onSubmit={onSupplierSubmit}
                  onCancel={() => {
                    setEditingSupplierId(null)
                    setSupplierForm(initialSupplierForm)
                  }}
                  isSubmitting={isSubmitting}
                  editingId={editingSupplierId}
                  fields={[
                    { label: 'Empresa', name: 'companyName', placeholder: 'ACME' },
                    { label: 'Contacto', name: 'contactName', placeholder: 'Luis Soto' },
                    { label: 'Correo electronico', name: 'email', type: 'email', placeholder: 'proveedor@empresa.com' },
                    { label: 'Telefono', name: 'phone', placeholder: '5551234567' },
                  ]}
                  items={suppliers}
                  itemTitle={(item) => item.companyName}
                  itemSubtitle={(item) => item.contactName}
                  itemMeta={(item) => `${item.email} | ${item.phone}`}
                  onEdit={handleSupplierEdit}
                  onDelete={(id) => performDelete(() => deleteSupplier(id), loadSuppliers, 'Proveedor eliminado')}
                  isLoading={isLoadingCrud}
                />
              )}

              {result && <StatusBanner result={result} />}
            </section>
          </section>
        ) : (
          <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-8">
              <div className="inline-flex items-center rounded-full border border-emerald-500/20 bg-[#07170f]/95 px-4 py-2 text-sm font-medium tracking-[0.18em] text-emerald-200 uppercase shadow-sm backdrop-blur-sm">
                Sistema de registro, usuarios, clientes y proveedores
              </div>

              <div className="space-y-6">
                <h2 className="max-w-3xl font-['Space_Grotesk'] text-5xl leading-tight font-semibold tracking-tight text-emerald-100 md:text-6xl">
                  Las opciones administrativas aparecen solo despues de iniciar sesion
                </h2>
                <p className="max-w-2xl text-lg leading-8 text-emerald-300">
                  El navbar mantiene visibles los accesos publicos y libera el menu de administracion una vez autenticado el usuario.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {highlights.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-3xl border border-emerald-500/10 bg-[#06130d]/90 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.35)]"
                  >
                    <h3 className="mb-3 font-['Space_Grotesk'] text-lg font-semibold text-emerald-100">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-6 text-emerald-300">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <section className="rounded-[2rem] border border-emerald-500/15 bg-[#05110a]/95 p-7 shadow-[0_30px_100px_rgba(0,0,0,0.6)] backdrop-blur-md md:p-8">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                    {meta.eyebrow}
                  </p>
                  <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-semibold text-emerald-100">
                    {meta.title}
                  </h2>
                </div>
                <div className="rounded-2xl bg-[#08160d] px-4 py-3 text-right text-xs text-emerald-100">
                  <p className="font-semibold">API</p>
                  <p>{meta.endpoint}</p>
                </div>
              </div>

              <p className="mb-6 rounded-2xl border border-dashed border-emerald-500/15 bg-[#07170f]/95 p-4 text-sm leading-6 text-emerald-300">
                {meta.description}
              </p>

              {activeSection === 'login' && (
                <form className="space-y-5" onSubmit={onLoginSubmit}>
                  <Field label="Correo electronico" name="email" type="email" value={loginForm.email} onChange={onChange(setLoginForm)} placeholder="usuario@empresa.com" />
                  <Field label="Contrasena" name="password" type="password" value={loginForm.password} onChange={onChange(setLoginForm)} placeholder="Ingresa tu contrasena" />
                  <SubmitButton isSubmitting={isSubmitting} label="Iniciar sesion" loadingLabel="Validando credenciales..." />
                </form>
              )}

              {activeSection === 'signup' && (
                <form className="space-y-5" onSubmit={onSelfRegisterSubmit}>
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="Nombre" name="firstName" value={selfRegisterForm.firstName} onChange={onChange(setSelfRegisterForm)} placeholder="Marco" />
                    <Field label="Apellido" name="lastName" value={selfRegisterForm.lastName} onChange={onChange(setSelfRegisterForm)} placeholder="Villegas" />
                  </div>
                  <Field label="Correo electronico" name="email" type="email" value={selfRegisterForm.email} onChange={onChange(setSelfRegisterForm)} placeholder="usuario@empresa.com" />
                  <Field label="Contrasena" name="password" type="password" value={selfRegisterForm.password} onChange={onChange(setSelfRegisterForm)} placeholder="Minimo 8 caracteres" />
                  <SubmitButton isSubmitting={isSubmitting} label="Registrarme" loadingLabel="Procesando registro..." />
                </form>
              )}

              {activeSection === 'recovery' && (
                <form className="space-y-5" onSubmit={onRecoverySubmit}>
                  <Field label="Correo electronico" name="email" type="email" value={recoveryForm.email} onChange={onChange(setRecoveryForm)} placeholder="usuario@empresa.com" />
                  <SubmitButton isSubmitting={isSubmitting} label="Solicitar recuperacion" loadingLabel="Procesando solicitud..." />
                </form>
              )}

              {result && <StatusBanner result={result} />}
            </section>
          </section>
        )}
      </main>
    </div>
  )
}

function NavButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
        active
          ? 'bg-emerald-400/15 text-emerald-100 shadow-[0_15px_40px_rgba(0,255,128,0.12)]'
          : 'bg-emerald-900/20 text-emerald-200 hover:bg-emerald-900/35'
      }`}
    >
      {children}
    </button>
  )
}

function CrudPanel({
  form,
  onChange,
  onSubmit,
  onCancel,
  isSubmitting,
  editingId,
  fields,
  items,
  itemTitle,
  itemSubtitle,
  itemMeta,
  onEdit,
  onDelete,
  isLoading,
}) {
  return (
    <div className="space-y-8">
      <form className="space-y-6 rounded-[1.75rem] border border-emerald-500/10 bg-[#07170f]/80 p-6" onSubmit={onSubmit}>
        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
          {fields.map((field) => (
            <Field
              key={field.name}
              label={field.label}
              name={field.name}
              type={field.type}
              value={form[field.name]}
              onChange={onChange}
              placeholder={field.placeholder}
              required={field.name !== 'password' || !editingId}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <SubmitButton
            isSubmitting={isSubmitting}
            label={editingId ? 'Guardar cambios' : 'Crear registro'}
            loadingLabel="Guardando..."
          />
          {editingId && (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-2xl border border-emerald-500/20 bg-[#08160d] px-5 py-4 font-semibold text-emerald-100 transition hover:bg-[#0b2a1b]"
            >
              Cancelar edicion
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
          Registros actuales
        </p>
        {isLoading ? (
          <div className="rounded-2xl border border-dashed border-emerald-500/15 bg-[#07170f]/95 p-4 text-sm text-emerald-300">
            Cargando informacion...
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-emerald-500/15 bg-[#07170f]/95 p-4 text-sm text-emerald-300">
            Todavia no hay registros.
          </div>
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            {items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-4 rounded-2xl border border-emerald-500/10 bg-[#06130d]/90 p-5"
              >
                <div>
                  <p className="font-semibold text-emerald-100">{itemTitle(item)}</p>
                  <p className="text-sm text-emerald-300">{itemSubtitle(item)}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-emerald-400">{itemMeta(item)}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onEdit(item)}
                    className="rounded-2xl border border-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-100 transition hover:bg-[#092114]"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    className="rounded-2xl bg-gradient-to-r from-rose-600 to-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:from-rose-500 hover:to-orange-400"
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function Field({ label, required = true, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-emerald-200">{label}</span>
      <input
        className="w-full rounded-2xl border border-emerald-600/30 bg-[#05110a] px-4 py-3 text-emerald-100 outline-none transition placeholder:text-emerald-400 focus:border-emerald-400 focus:bg-[#072214] focus:ring-4 focus:ring-emerald-400/20"
        required={required}
        {...props}
      />
    </label>
  )
}

function SubmitButton({ isSubmitting, label, loadingLabel }) {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className="rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-300 px-5 py-4 font-semibold text-slate-950 transition shadow-[0_12px_30px_rgba(16,185,129,0.24)] hover:from-emerald-400 hover:to-emerald-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-300"
    >
      {isSubmitting ? loadingLabel : label}
    </button>
  )
}

function StatusBanner({ result }) {
  return (
    <div
      className={`mt-6 rounded-2xl border px-4 py-4 ${
        result.type === 'success'
          ? 'border-emerald-400/40 bg-[#0b2517] text-emerald-100'
          : 'border-rose-400/40 bg-[#2b0c0f] text-rose-200'
      }`}
    >
      <p className="font-semibold">{result.title}</p>
      <p className="mt-1 text-sm text-emerald-200">{result.message}</p>
    </div>
  )
}

function formatDate(value) {
  return new Date(value).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function formatDateTime(value) {
  return new Date(value).toLocaleString('es-MX', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default App
