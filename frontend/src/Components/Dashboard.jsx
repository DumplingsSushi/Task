import { useEffect , useState } from "react";
import { useNavigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode";
import EditUser from "./EditUser";
import AddTask from "./AddTask";
import Task from "./Tasks";
import Img from "../assets/task.png";
import axios from "axios";

const Dashboard = () => {
    const nav = useNavigate();
    const [data , setData] = useState(null);
    const [openEdit , setOpenEdit] = useState(false);
    const [openTask , setOpenTask] = useState(false);
    const [localReload, setLocalReload] = useState(false);
    const [pendingCount, setPendingCount] = useState(0);
    const [completedCount, setCompletedCount] = useState(0);

    const Fetch = async () => {
            const token = localStorage.getItem("token");
                if(!token){
                    nav('/Login');
                }
                try{
                    const decoded = jwtDecode(token);
                    const res  = await axios.get(`http://localhost:5000/edit/${decoded.id}`,{headers: {Authorization: `Bearer ${token}`}});
                    setData(res.data);
                }
                catch(err){
                    console.log("Invalid token");
                    localStorage.removeItem("token");
                    nav('/Login');
                }
    }

    useEffect(() =>{
        Fetch();
    },[]);

    function handleLogout(){
        localStorage.removeItem("token");
        nav('/Login');
    }

    return ( 
        <div className="h-screen w-full bg-linear-to-br from-purple-400 to-indigo-400 px-6 py-4">
            <div className="bg-white/40 w-full h-18 rounded-xl flex items-center  shadow-lg">
                <h1 className="text-3xl font-bold text-gray-800 pl-4">Task Manager</h1>
                <div className="ml-auto mr-4 flex items-center gap-2">
                    <img className="w-14 h-14 " src={Img} alt="no image " />
                    <h2 className="mr-2 cursor-pointer text-2xl/2">{data?.name}</h2>
                    <button 
                    onClick={() => {setOpenEdit(true)}} 
                    className="border px-2 pb-1 rounded-md bg-linear-to-r from-purple-500 to-indigo-500  hover:from-indigo-500 hover:to-purple-600 hover:text-xl cursor-pointer transition-all duration-300">
                         Change Details ?
                    </button>
                    <button 
                    onClick={handleLogout} 
                    className="border px-2 pb-1 rounded-md bg-linear-to-r from-red-500 to-indigo-300  hover:from-indigo-500 hover:to-red-600 hover:text-xl cursor-pointer transition-all duration-300">
                        Logout
                    </button>
                </div>
            </div>
            {openEdit && <EditUser user={data} onClose={() => setOpenEdit(false)} onSave={() => {setOpenEdit(false);Fetch()}} />}
            <div className="bg-white/40 w-full h-[80vh] mt-2 rounded-xl p-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="text-2xl font-semibold">Welcome Back {data?.name} </h3>
                        <p className="w-fit mt-4">Stay Productive And Organised</p>
                    </div>
                    <div className="flex gap-5 ">
                        <div className="flex h-18 items-center justify-center px-4 gap-4 py-2 rounded-lg bg-linear-to-r from-indigo-400 to-green-400 text-gray-900 shadow-md w-2/3">
                            <span className="text-3xl font-bold">{pendingCount}</span>
                            <span className="text-2xl font-medium">Pending</span>
                        </div>
                        <div className="flex h-18 items-center justify-center px-4 gap-4 py-2 rounded-lg bg-linear-to-r from-green-500 to-indigo-500 text-gray-900 shadow-md w-2/3">
                            <span className="text-3xl font-bold">{completedCount}</span>
                            <span className="text-2xl font-medium">Completed</span>
                        </div>
                    </div> 
                </div>
                <button onClick={() => setOpenTask(true)} className="mt-4 inline-flex items-center gap-1 bg-linear-to-r from-purple-500 to-indigo-500 cursor-pointer text-white px-3 py-1 rounded-lg hover:from-indigo-500 hover:to-purple-600 hover:text-xl transition-all duration-300">
                    <span className="text-lg">＋</span> Add Task
                </button>

                    <Task localReload={localReload}
                    setPendingCount={setPendingCount}
                    setCompletedCount={setCompletedCount}/>

            </div>
            {openTask && <AddTask user={data} onClose={() => setOpenTask(false)} onSave={() => {setOpenTask(false); setLocalReload(prev => !prev);}} />}
            
        </div>
     );
}
 
export default Dashboard;