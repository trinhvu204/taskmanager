import { useDroppable } from '@dnd-kit/core';
import TaskCard from './TaskCard';
import { Card } from 'react-bootstrap';

const Column = ({ id, title, tasks, onTaskUpdate, onTaskEdit, users }) => {
    const { setNodeRef } = useDroppable({
        id: id,
    });

    return (
        <div className="d-flex flex-column h-100" style={{ minWidth: '320px', maxWidth: '320px' }}>
            <div className="d-flex align-items-center justify-content-between mb-3 px-2">
                <h6 className="text-uppercase text-secondary fw-bold m-0 small tracking-wide">{title}</h6>
                <span className="badge bg-secondary bg-opacity-25 text-dark rounded-pill">{tasks.length}</span>
            </div>

            <Card className="flex-grow-1 bg-light border-0 rounded-3 shadow-sm bg-opacity-50">
                <Card.Body ref={setNodeRef} className="p-2 overflow-auto custom-scrollbar d-flex flex-column gap-2">
                    {tasks.map((task) => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            onTaskUpdate={onTaskUpdate}
                            onEdit={() => onTaskEdit(task)}
                            users={users}
                        />
                    ))}
                </Card.Body>
            </Card>
        </div>
    );
};

export default Column;
