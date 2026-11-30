import { useDraggable } from '@dnd-kit/core';
import { Card, Badge, Dropdown } from 'react-bootstrap';
import { taskApi } from '../api/taskApi';
import toast from 'react-hot-toast';

const TaskCard = ({ task, onTaskUpdate, onEdit, users = [] }) => {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: task._id,
    });

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    } : undefined;

    const getPriorityColor = (p) => {
        switch (p) {
            case 'High': return 'danger';
            case 'Medium': return 'warning';
            case 'Low': return 'secondary';
            default: return 'info';
        }
    };

    const handleDelete = async () => {
        if (!window.confirm("Delete this task?")) return;
        try {
            await taskApi.delete(task._id);
            toast.success("Task deleted");
            if (onTaskUpdate) onTaskUpdate();
        } catch (error) {
            toast.error("Failed to delete task");
        }
    };

    const handleAssign = async (userId) => {
        try {
            // Optimistic update (handled by parent fetch usually, but we can just fire api)
            await taskApi.update(task._id, { ...task, assigneeId: userId || null });
            toast.success("Assignee updated");
            if (onTaskUpdate) onTaskUpdate();
        } catch (error) {
            console.error(error);
            toast.error("Failed to update assignee");
        }
    };

    // Helper to get assignee details
    const getAssignee = () => {
        if (!task.assigneeId) return null;
        // If populated
        if (typeof task.assigneeId === 'object') return task.assigneeId;
        // If just ID
        return users.find(u => u._id === task.assigneeId);
    };

    const assignee = getAssignee();

    // Initials helper
    const getInitials = (name) => {
        if (!name) return "?";
        return name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
    };

    // Prevent drag when clicking dropdown
    const stopPropagation = (e) => {
        e.stopPropagation();
    };

    return (
        <Card
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className="mb-3 shadow-sm border-0 task-card"
        >
            <Card.Body className="p-3">
                <div className="d-flex justify-content-between align-items-start mb-2">
                    <Card.Title className="h6 text-dark flex-grow-1 m-0">{task.title}</Card.Title>
                    <Dropdown align="end" onClick={stopPropagation} onPointerDown={stopPropagation}>
                        <Dropdown.Toggle as="div" className="text-muted px-1 no-caret" id={`dropdown-${task._id}`} style={{ cursor: 'pointer' }}>
                            ⋮
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                            <Dropdown.Item onClick={() => onEdit && onEdit(task)}>Edit</Dropdown.Item>
                            <Dropdown.Item className="text-danger" onClick={handleDelete}>Delete</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>

                <Card.Text className="text-secondary small mb-3 text-truncate" style={{ maxHeight: '3rem' }}>
                    {task.description}
                </Card.Text>

                <div className="d-flex justify-content-between align-items-center">
                    <Badge bg={getPriorityColor(task.priority)} pill>{task.priority}</Badge>

                    <Dropdown align="end" onClick={stopPropagation} onPointerDown={stopPropagation}>
                        <Dropdown.Toggle as="div" className="p-0 border-0 bg-transparent no-caret" id={`assignee-${task._id}`} style={{ cursor: 'pointer' }}>
                            {assignee ? (
                                <div
                                    className="rounded-circle d-flex align-items-center justify-content-center text-white small"
                                    style={{ width: '28px', height: '28px', fontSize: '10px', backgroundColor: '#6c757d', border: '1px solid #fff', boxShadow: '0 0 0 1px #ced4da' }}
                                    title={assignee.name || assignee.email}
                                >
                                    {getInitials(assignee.name || assignee.email)}
                                </div>
                            ) : (
                                <div
                                    className="bg-white rounded-circle d-flex align-items-center justify-content-center text-secondary small"
                                    style={{ width: '28px', height: '28px', fontSize: '12px', border: '1px dashed #adb5bd' }}
                                    title="Unassigned"
                                >
                                    <span role="img" aria-label="unassigned">👤</span>
                                </div>
                            )}
                        </Dropdown.Toggle>

                        <Dropdown.Menu style={{ maxHeight: '200px', overflowY: 'auto' }}>
                            <Dropdown.Header>Assign to...</Dropdown.Header>
                            <Dropdown.Item onClick={() => handleAssign(null)} active={!assignee}>
                                <em>Unassigned</em>
                            </Dropdown.Item>
                            <Dropdown.Divider />
                            {users.map(u => (
                                <Dropdown.Item
                                    key={u._id}
                                    onClick={() => handleAssign(u._id)}
                                    active={assignee && (assignee._id === u._id || assignee === u._id)}
                                    className="d-flex align-items-center gap-2"
                                >
                                    <div className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center" style={{ width: '20px', height: '20px', fontSize: '8px' }}>
                                        {getInitials(u.name || u.email)}
                                    </div>
                                    <span className="text-truncate" style={{ maxWidth: '150px' }}>{u.name || u.email}</span>
                                </Dropdown.Item>
                            ))}
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
            </Card.Body>
        </Card>
    );
};

export default TaskCard;
