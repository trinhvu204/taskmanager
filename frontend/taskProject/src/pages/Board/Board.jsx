import { useState, useEffect, useContext } from 'react';
import { DndContext, closestCorners, MouseSensor, TouchSensor, useSensor, useSensors, DragOverlay } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import Column from '../../components/Column';
import TaskCard from '../../components/TaskCard';
import CreateTaskModal from '../../components/CreateTaskModal';
import { taskApi, groupApi, userApi } from '../../api/taskApi';
import toast from 'react-hot-toast';
import { AuthContext } from '../../contexts/AuthContext';
import { Button, Container } from 'react-bootstrap';

const Board = () => {
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const [activeTask, setActiveTask] = useState(null);
    const [iscreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [defaultGroupId, setDefaultGroupId] = useState(null);
    const { user } = useContext(AuthContext);

    const columns = ['TODO', 'IN_PROGRESS', 'DONE'];

    useEffect(() => {
        fetchTasks();
        fetchDefaultGroup();
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await userApi.getAll();
            setUsers(res.data || []);
        } catch (error) {
            console.error("Failed to load users", error);
        }
    };

    const fetchDefaultGroup = async () => {
        try {
            const res = await groupApi.getMyGroups();
            if (res.data && res.data.length > 0) {
                setDefaultGroupId(res.data[0]._id);
            } else {
                // Create default group if none exists
                const newGroup = await groupApi.create({ name: "Personal" });
                setDefaultGroupId(newGroup.data._id);
            }
        } catch (error) {
            console.error("Failed to fetch/create group", error);
        }
    };

    const fetchTasks = async () => {
        try {
            const res = await taskApi.getAll();
            setTasks(res.data?.data || []);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load tasks");
        }
    };

    const getTasksByStatus = (status) => {
        return Array.isArray(tasks) ? tasks.filter(task => task.status === status) : [];
    };

    const sensors = useSensors(
        useSensor(MouseSensor, {
            activationConstraint: {
                distance: 10,
            },
        }),
        useSensor(TouchSensor)
    );

    const handleDragStart = (event) => {
        const { active } = event;
        const task = tasks.find(t => t._id === active.id);
        setActiveTask(task);
    };

    const handleDragEnd = async (event) => {
        const { active, over } = event;
        setActiveTask(null);

        if (!over) return;

        const taskId = active.id;
        const newStatus = over.id; // Column ID is the status

        const task = tasks.find(t => t._id === taskId);

        if (task.status === newStatus) return;

        // Optimistic UI update
        const updatedTasks = tasks.map(t =>
            t._id === taskId ? { ...t, status: newStatus } : t
        );
        setTasks(updatedTasks);

        try {
            await taskApi.updateStatus(taskId, newStatus);
        } catch (error) {
            toast.error("Failed to update task status");
            fetchTasks(); // Revert on error
        }
    };

    return (
        <Container fluid className="h-100 d-flex flex-column p-0">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-dark mb-1">Board</h2>
                    <p className="text-secondary small mb-0">Manage your tasks and projects</p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => setIsCreateModalOpen(true)}
                    className="d-flex align-items-center gap-2"
                >
                    <span>+</span> Create Task
                </Button>
            </div>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCorners}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
            >
                <div className="d-flex gap-3 h-100 overflow-x-auto pb-3 board-container align-items-stretch">
                    {columns.map(status => (
                        <Column
                            key={status}
                            id={status}
                            title={status.replace('_', ' ')}
                            tasks={getTasksByStatus(status)}
                            onTaskUpdate={fetchTasks}
                            onTaskEdit={(task) => setEditingTask(task)}
                            users={users}
                        />
                    ))}
                </div>
                <DragOverlay>
                    {activeTask ? <TaskCard task={activeTask} users={users} /> : null}
                </DragOverlay>
            </DndContext>

            {/* Create Modal */}
            {iscreateModalOpen && (
                <CreateTaskModal
                    userId={user?._id}
                    onClose={() => setIsCreateModalOpen(false)}
                    onSuccess={fetchTasks}
                />
            )}

            {/* Edit Modal */}
            {editingTask && (
                <CreateTaskModal
                    userId={user?._id}
                    task={editingTask}
                    onClose={() => setEditingTask(null)}
                    onSuccess={fetchTasks}
                />
            )}
        </Container>
    );
};

export default Board;
