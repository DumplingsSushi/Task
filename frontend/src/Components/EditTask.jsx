import { useState, useEffect } from "react";
import axios from "axios";

const EditTask = ({ task, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        date: "",
        dueDate: "",
        status: false,
    });

    useEffect(() => {
        if (task) {
            setFormData({
                title: task.title || "",
                description: task.description || "",
                date: task.date ? task.date.split("T")[0] : "",
                dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
                status: task.status || false,
            });
        }
    }, [task]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        try {
            await axios.put(`http://localhost:5000/edit-task/${task._id}`, formData, {
                headers: { Authorization: `Bearer ${token}` },
            });
            alert("Task updated successfully!");
            onSave();
            onClose();
        } catch (err) {
            console.error("Error updating task:", err);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-96 relative">
                <button onClick={onClose} className="absolute top-3 right-3 text-sm cursor-pointer">❌</button>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <h1 className="text-xl text-center font-semibold">Edit Task</h1>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Task Title"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                        required
                    />
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        placeholder="Enter task details here..."
                        className="w-full h-32 px-4 py-2 border rounded-lg focus:outline-none resize-none"
                    ></textarea>
                    <div className="flex gap-2">
                        <div className="flex flex-col">
                            <label className="mx-auto" htmlFor="date">Start Date</label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className="w-fit px-2 py-2 border rounded-lg focus:outline-none"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="mx-auto" htmlFor="dueDate">Due Date</label>
                            <input
                                type="date"
                                name="dueDate"
                                value={formData.dueDate}
                                onChange={handleChange}
                                className="w-fit px-2 py-2 border rounded-lg focus:outline-none"
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="cursor-pointer w-full py-2 bg-purple-500 text-white font-semibold rounded-lg hover:bg-indigo-600 transition"
                    >
                        Update Task
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EditTask;
