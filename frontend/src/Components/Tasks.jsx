import axios from "axios";
import { useEffect, useState } from "react";
import EditTask from "./EditTask";

const Tasks = ({localReload , setPendingCount, setCompletedCount }) => {
    const token = localStorage.getItem("token");
    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");
    const [reload, setReload] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);

    useEffect(() => {
        const Fetch = async () => {
            try {
                const res = await axios.get("http://localhost:5000/tasks", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setTasks(res.data);
            } catch (err) {
                console.log("Error fetching tasks:", err);
            }
        };
        Fetch();
    }, [reload , localReload]);

    const handelDelete = async (id) => {
        try {
            await axios.delete("http://localhost:5000/del/" + id, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setReload(!reload);
        } catch (error) {
            console.log(error);
        }
    };

    const handelComplete = (id) => async () => {
        try {
            await axios.put("http://localhost:5000/complete/" + id, {}, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setReload(!reload);
        } catch (error) {
            console.log(error);
        }
    };

    const handelIncomplete = (id) => async () => {
        try {
            await axios.put("http://localhost:5000/incomplete/" + id, {}, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setReload(!reload);
        } catch (error) {
            console.log(error);
        }
    };

    const filteredTasks = tasks.filter(
        (task) =>
            task.title.toLowerCase().includes(search.toLowerCase()) ||
            task.description?.toLowerCase().includes(search.toLowerCase())
    );

    const pendingTasks = filteredTasks.filter((task) => !task.status);
    const completedTasks = filteredTasks.filter((task) => task.status);

    useEffect(() => {
        setPendingCount(pendingTasks.length);
        setCompletedCount(completedTasks.length);
    }, [pendingTasks, completedTasks]);

    return (
        <div className="w-full h-[50vh]">
            <div className="w-full flex justify-between items-baseline pr-20 mt-5">
                <h1 className="text-xl ml-20 mt-2">Pending Tasks 🕧</h1>
                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-1/3 h-1/2 px-4 py-2 rounded-lg focus:outline-none"
                />
                <h2 className="text-xl">Completed Tasks ✅</h2>
            </div>
            <div className="flex gap-4 mt-4">
                <div style={{
                    overflow:'auto',
                    scrollbarWidth:'none',
                    msOverflowStyle:'none'
                }} className="w-2/3 max-h-[40vh] pr-2">
                    {pendingTasks.map((task, index) => (
                        <div key={task._id} className="flex items-center gap-4 px-4 py-2">
                            <span className="flex items-center justify-center">{index + 1}.</span>
                            <div className="flex-1">
                                <div className="flex items-baseline gap-4">
                                    <h1 className="font-semibold text-lg text-gray-800">{task.title}</h1>
                                    <p className="text-gray-600 text-sm">
                                        Due on: {task.dueDate ? task.dueDate.split("T")[0] : "No due date"}
                                    </p>
                                </div>
                                <p className="text-gray-700">{task.description}</p>
                            </div>
                            <div className="flex items-center gap-4 ml-auto">
                                <button
                                    onClick={handelComplete(task._id)}
                                    className="cursor-pointer text-xl hover:text-3xl mb-2 transition-all duration-700"
                                >
                                    ✔️
                                </button>
                                <button
                                    className="h-fit inline-flex items-center gap-1 bg-linear-to-r from-purple-500 to-indigo-500 text-white px-3 py-1 rounded-lg hover:from-indigo-500 hover:to-purple-600 hover:text-xl transition-all duration-300"
                                    onClick={() => { setSelectedTask(task); setEditOpen(true); }}
                                >
                                    Edit
                                </button>
                                <button
                                    className="h-fit inline-flex items-center gap-1 bg-linear-to-r from-purple-500 to-indigo-500 text-white px-3 py-1 rounded-lg hover:from-indigo-500 hover:to-purple-600 hover:text-xl transition-all duration-300"
                                    onClick={() => handelDelete(task._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                <div  style={{
                    overflow:'auto',
                    scrollbarWidth:'none',
                    msOverflowStyle:'none'
                }} className="w-1/3 max-h-[40vh] pl-4 pr-2">
                    {completedTasks.map((task, index) => (
                        <div key={task._id} className="flex items-center gap-4 px-4 py-2">
                            <span className="flex items-center justify-center">{index + 1}.</span>
                            <div className="flex-1">
                                <h1 className="font-semibold text-lg text-gray-800">{task.title}</h1>
                            </div>
                            <div className="flex items-center gap-4 ml-auto">
                                <button
                                    onClick={handelIncomplete(task._id)}
                                    className="cursor-pointer text-xl hover:text-2xl mb-2 transition-all duration-700"
                                >
                                    ⌛
                                </button>
                                <button
                                    className="h-fit inline-flex items-center gap-1 bg-linear-to-r from-purple-500 to-indigo-500 text-white px-3 py-1 rounded-lg hover:from-indigo-500 hover:to-purple-600 hover:text-lg transition-all duration-300"
                                    onClick={() => handelDelete(task._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {editOpen && selectedTask && (
                <EditTask
                    task={selectedTask}
                    onClose={() => setEditOpen(false)}
                    onSave={reload => {setEditOpen(false); setReload(!reload);}}
                />
            )}
        </div>
    );
};

export default Tasks;
