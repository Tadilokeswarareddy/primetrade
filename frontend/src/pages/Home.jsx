import React, { useEffect, useState } from 'react'
import api from '../api'
import {useNavigate}from 'react-router-dom'

const Home = () => {
  const [notes,SetNotes]=useState([])
  const [title,SetTitle]=useState('')
  const [note,SetNote]=useState('')
  const navigate = useNavigate()
  useEffect(()=>{
    getNotes();

  },[])

  const getNotes=()=>{
    api.get("/api/notes/").then((res)=>res.data).then((data)=>{SetNotes(data);console.log(data)}).catch((err)=>alert(err))

  }
  const deleteNotes = (id)=>{
    api.delete(`/api/notesdelete/${id}/`).then((res)=>{
      if(res.status===204) alert("Note deleted!")
      else alert("Failed to delete note")
    }).catch((error)=>alert(error))
    getNotes()
  }

  const createNote=(e)=>{
    e.preventDefault()
    api.post("/api/notes/",{title,note}).then((res)=>{
      if(res.status===201) alert("Note created")
      else alert("Failed t make note")
    })
    .catch((err)=>alert(err))
    getNotes()
  }

  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center p-6">
      <div className="w-full max-w-4xl">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold tracking-tight">Notes</h1>

        </header>

        <form onSubmit={createNote} className="mb-6 bg-black text-white p-4 rounded-lg ">
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Title</label>
            <input value={title} onChange={(e)=>SetTitle(e.target.value)} className="w-full px-3 py-2 bg-white text-black rounded border " placeholder="Enter title" required/>
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Note</label>
            <textarea value={note} onChange={(e)=>SetNote(e.target.value)} className="w-full px-3 py-2 bg-white text-black rounded border " placeholder="Write your note..." rows={4} required
            />
          </div>
          <div className="flex justify-end">
            <button type="submit" className="px-4 py-2 border border-white rounded-md "> Create Note</button>
          </div>
        </form>


        <section>
          {notes && notes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notes.map((n) => (
                <article key={n.id} className="border border-black rounded-lg p-4 bg-white">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-lg font-semibold">{n.title}</h2>
                      <p className="mt-2 text-sm whitespace-pre-wrap">{n.note}</p>
                    </div>
                    <div className="ml-4 flex flex-col items-end">
                      <button
                        onClick={() => deleteNotes(n.id)}
                        className="text-sm px-3 py-1 border border-black rounded  mb-2"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => { SetTitle(n.title); SetNote(n.note); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        className="text-sm px-3 py-1 border border-black rounded "
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-700">No notes found. Create your first note!</div>
          )}
        </section>
      </div>


    </div>
  )
}

export default Home
