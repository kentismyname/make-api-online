import { useEffect, useState } from "react";

import api from "./api/api";

import UserTable from "./components/UserTable";

import UserForm from "./components/UserForm";

function App() {

    const [users, setUsers] = useState([]);
    const [editingUser, setEditingUser] = useState(null);

    async function loadUsers() {

        try {

            const res = await api.get("/users");

            setUsers(res.data.data);

        } catch (err) {

            console.error(err);

            alert("Failed to load users.");

        }

    }

    async function createUser(user) {

        try {

            await api.post("/users", user);

            loadUsers();

        } catch (err) {

            console.error(err);

            alert(err.response?.data?.message || "Error");

        }

    }

    async function deleteUser(id) {

        if (!window.confirm("Delete this user?")) {
            return;
        }

        try {

            await api.delete(`/users/${id}`);

            loadUsers();

        } catch (err) {

            console.error(err);

            alert("Delete failed.");

        }

    }

    async function updateUser(user) {

        try {

            await api.put(`/users/${user.id}`, {
                name: user.name,
                email: user.email
            });

            setEditingUser(null);

            loadUsers();

        } catch (err) {

            console.error(err);

            alert("Update failed.");

        }

    }

    useEffect(() => {

        loadUsers();

    }, []);

    return (

        <div className="container mt-5">

            <h2 className="mb-4">

                Cloudflare CRUD Demo

            </h2>

            <UserForm

                onSave={createUser}

                onUpdate={updateUser}

                editingUser={editingUser}

                onCancel={() => setEditingUser(null)}

            />

            <UserTable
                users={users}
                onEdit={setEditingUser}
                onDelete={deleteUser}
            />

        </div>

    );

}

export default App;