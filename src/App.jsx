import React, { useState, useEffect } from "react"
import Button from "@mui/material/Button"
import Dialog from "@mui/material/Dialog"

const url = "https://69b7ccdbffbcd0286096375e.mockapi.io/users"

const emptyUser = {
  avatar: "",
  name: "",
  city: "",
  phone: "",
  status: false,
}

export default function App() {
  const [users, setUsers] = useState([])

  const [openEdit, setOpenEdit] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)

  const [openAdd, setOpenAdd] = useState(false)
  const [newUser, setNewUser] = useState(emptyUser)

  async function getUsers() {
    try {
      const res = await fetch(url)
      const data = await res.json()
      setUsers(data)
    } catch (err) {
      console.error(err)
    }
  }

  async function deleteUser(id) {
    try {
      await fetch(`${url}/${id}`, { method: "DELETE" })
      getUsers()
    } catch (err) {
      console.error(err)
    }
  }

  async function updateUser(user) {
    try {
      await fetch(`${url}/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      })

      getUsers()
      setOpenEdit(false)
      setSelectedUser(null)
    } catch (err) {
      console.error(err)
    }
  }
  async function createUser() {
    try {
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      })

      getUsers()
      setOpenAdd(false)
      setNewUser(emptyUser)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <div className="p-4">
      <Button variant="contained" onClick={() => setOpenAdd(true)}>
        + Add User
      </Button>
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)}>
        <div className="p-5 flex flex-col gap-3 w-[300px]">

          <input
            placeholder="Avatar"
            value={newUser.avatar}
            onChange={(e) =>
              setNewUser({ ...newUser, avatar: e.target.value })
            }
            className="border p-2"
          />

          <input
            placeholder="Name"
            value={newUser.name}
            onChange={(e) =>
              setNewUser({ ...newUser, name: e.target.value })
            }
            className="border p-2"
          />

          <input
            placeholder="City"
            value={newUser.city}
            onChange={(e) =>
              setNewUser({ ...newUser, city: e.target.value })
            }
            className="border p-2"
          />

          <input
            placeholder="Phone"
            value={newUser.phone}
            onChange={(e) =>
              setNewUser({ ...newUser, phone: e.target.value })
            }
            className="border p-2"
          />

          <div className="flex gap-2">
            <Button variant="contained" onClick={createUser}>
              Save
            </Button>
            <Button onClick={() => setOpenAdd(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Dialog>

      <Dialog open={openEdit} onClose={() => setOpenEdit(false)}>
        <div className="p-5 flex flex-col gap-3 w-[300px]">

          <input
            value={selectedUser?.avatar || ""}
            onChange={(e) =>
              setSelectedUser((prev) => ({
                ...prev,
                avatar: e.target.value,
              }))
            }
            className="border p-2"
          />

          <input
            value={selectedUser?.name || ""}
            onChange={(e) =>
              setSelectedUser((prev) => ({
                ...prev,
                name: e.target.value,
              }))
            }
            className="border p-2"
          />
          <input
            value={selectedUser?.city || ""}
            onChange={(e) =>
              setSelectedUser((prev) => ({
                ...prev,
                city: e.target.value,
              }))
            }
            className="border p-2"
          />
          <input
            value={selectedUser?.phone || ""}
            onChange={(e) =>
              setSelectedUser((prev) => ({
                ...prev,
                phone: e.target.value,
              }))
            }
            className="border p-2"
          />

          <div className="flex gap-2">
            <Button
              variant="contained"
              onClick={() => updateUser(selectedUser)}
            >
              Save
            </Button>

            <Button onClick={() => setOpenEdit(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Dialog>

      <table className="mt-6 w-full border">

        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 text-left">User</th>
            <th className="p-2 text-left">City</th>
            <th className="p-2 text-left">Status</th>
            <th className="p-2 text-left">Phone</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-t">

              <td className="p-2 flex items-center gap-2">
                <img
                  src={user.avatar}
                  className="w-10 h-10 rounded-full"
                />
                {user.name}
              </td>

              <td className="p-2">{user.city}</td>

              <td className="p-2">
                {user.status ? "Active" : "Inactive"}
              </td>

              <td className="p-2 flex justify-between items-center">

                {user.phone}

                <div className="flex gap-2">
                  <Button
                    color="error"
                    onClick={() => deleteUser(user.id)}
                  >
                    Delete
                  </Button>

                  <Button
                    onClick={() => {
                      setSelectedUser({ ...user })
                      setOpenEdit(true)
                    }}
                  >
                    Edit
                  </Button>
                </div>

              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  )
}