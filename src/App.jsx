import React, { useState } from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { FaTrashAlt } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";

function App() {
  const [todo, setTodo] = useState("")
  const [list, setList] = useState([])
  const [editIdx, setEditIdx] = useState(null)
  const [editTxt, setEditTxt] = useState("")

  const addTodo = () => {
    if (todo === "") return
    setList([...list, todo])
    setTodo("")
  }

  const remove = (i) => {
    const arr = list.filter((_, idx) => idx !== i)
    setList(arr)
  }

  const edit = (i) => {
    setEditIdx(i)
    setEditTxt(list[i])
  }

  const save = (e) => {
    if (e.key === "Enter") {
      const copy = [...list]
      copy[editIdx] = editTxt
      setList(copy)
      setEditIdx(null)
    }
  }

  return (
    <div className="h-screen bg-black/55 flex items-center justify-center">
      <div className="bg-white p-4 rounded-xl w-[400px] min-h-[500px]">
        <form onSubmit={(e)=>e.preventDefault()} className="flex gap-2 mb-4">
          <Input
            placeholder="Todo..."
            value={todo}
            onChange={(e)=>setTodo(e.target.value)}
          />
          <Button onClick={addTodo}><FaPlus /></Button>
        </form>

        <div className="flex flex-col gap-2">
          {list.length === 0 && <p className="text-gray-400 text-center">Hali todos yo'q</p>}

          {list.map((t, i) => (
            <div key={i} className="flex items-center justify-between bg-gray-100 rounded-lg p-2">
              {editIdx === i ? (
                <Input
                  value={editTxt}
                  onChange={(e)=>setEditTxt(e.target.value)}
                  onKeyDown={save}
                  autoFocus
                />
              ) : (
                <>
                  <span>{t}</span>
                  <div className="flex gap-2">
                    <Button size="icon" variant="outline" onClick={()=>edit(i)}>
                      <FaEdit />
                    </Button>
                    <Button
                      size="icon"
                      className="bg-white text-black border hover:bg-gray-100"
                      onClick={()=>remove(i)}
                    >
                     <FaTrashAlt />
                    </Button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
