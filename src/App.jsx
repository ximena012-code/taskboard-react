import { useEffect, useMemo, useState } from 'react'

const COLUMNS = [
  { id: 'todo', title: 'To Do' },
  { id: 'doing', title: 'Doing' },
  { id: 'done', title: 'Done' },
]

const SEED = [
  { id: '1', title: 'Diseñar wireframe del login', tag: 'UI', status: 'todo' },
  { id: '2', title: 'Consumir API de usuarios', tag: 'API', status: 'doing' },
  { id: '3', title: 'Validar formularios', tag: 'QA', status: 'todo' },
  { id: '4', title: 'Deploy preview en Vercel', tag: 'DevOps', status: 'done' },
]

const KEY = 'taskboard-react-v1'

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || SEED } catch { return SEED }
  })
  const [q, setQ] = useState('')
  const [title, setTitle] = useState('')
  const [tag, setTag] = useState('UI')

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(tasks)) }, [tasks])

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return tasks
    return tasks.filter(t => t.title.toLowerCase().includes(s) || t.tag.toLowerCase().includes(s))
  }, [tasks, q])

  function addTask(e) {
    e.preventDefault()
    if (!title.trim()) return
    setTasks(prev => [{ id: crypto.randomUUID(), title: title.trim(), tag, status: 'todo' }, ...prev])
    setTitle('')
  }

  function move(id, status) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t))
  }

  function remove(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="app">
      <header className="top">
        <div>
          <p className="eyebrow">Frontend portfolio</p>
          <h1>TaskBoard</h1>
          <p className="lead">Kanban simple en React con búsqueda y persistencia local.</p>
        </div>
        <form className="add" onSubmit={addTask}>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Nueva tarea..." />
          <select value={tag} onChange={e => setTag(e.target.value)}>
            <option>UI</option><option>API</option><option>QA</option><option>DevOps</option>
          </select>
          <button type="submit">Agregar</button>
        </form>
      </header>

      <div className="toolbar">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar tarea o tag..." />
        <span>{filtered.length} tareas</span>
      </div>

      <div className="board">
        {COLUMNS.map(col => (
          <section key={col.id} className="col">
            <h2>{col.title} <em>{filtered.filter(t => t.status === col.id).length}</em></h2>
            <div className="stack">
              {filtered.filter(t => t.status === col.id).map(t => (
                <article key={t.id} className="card">
                  <div className="card-top">
                    <span className="tag">{t.tag}</span>
                    <button className="x" onClick={() => remove(t.id)} aria-label="Eliminar">×</button>
                  </div>
                  <h3>{t.title}</h3>
                  <div className="moves">
                    {COLUMNS.filter(c => c.id !== t.status).map(c => (
                      <button key={c.id} onClick={() => move(t.id, c.id)}>{c.title}</button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}