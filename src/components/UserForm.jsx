import { useEffect, useState } from "react";

function UserForm({

    onSave,
    onUpdate,
    editingUser,
    onCancel

}) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {

        if (editingUser) {

            setName(editingUser.name);
            setEmail(editingUser.email);

        } else {

            setName("");
            setEmail("");

        }

    }, [editingUser]);

    async function handleSubmit(e) {

        e.preventDefault();

        if (editingUser) {

            await onUpdate({

                id: editingUser.id,

                name,

                email

            });

        } else {

            await onSave({

                name,

                email

            });

        }

    }

    return (

        <form
            onSubmit={handleSubmit}
            className="card p-3 mb-4"
        >

            <h4 className="mb-3">

                {editingUser ? "Edit User" : "Add User"}

            </h4>

            <div className="mb-3">

                <label>Name</label>

                <input
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

            </div>

            <div className="mb-3">

                <label>Email</label>

                <input
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

            </div>

            <button className="btn btn-primary me-2">

                {

                    editingUser

                        ? "Update User"

                        : "Save User"

                }

            </button>

            {

                editingUser && (

                    <button
                        type="button"
                        className="btn btn-secondary ms-2"
                        onClick={onCancel}
                    >

                        Cancel

                    </button>

                )

            }

        </form>

    );

}

export default UserForm;