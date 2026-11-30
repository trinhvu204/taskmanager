import { useForm } from "react-hook-form";
import { taskApi, groupApi } from "../api/taskApi";
import toast from "react-hot-toast";
import { Modal, Button, Form, Spinner, Row, Col } from 'react-bootstrap';
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const CreateTaskModal = ({ userId, task, onClose, onSuccess }) => {
    const isEditMode = !!task;
    const { register, handleSubmit, setValue, watch, reset, formState: { errors, isSubmitting } } = useForm();
    const [groups, setGroups] = useState([]);
    const [loadingGroups, setLoadingGroups] = useState(true);
    const [members, setMembers] = useState([]);
    const [loadingMembers, setLoadingMembers] = useState(false);

    const selectedGroupId = watch("groupId");

    // Initialize form with task data if in edit mode
    useEffect(() => {
        if (isEditMode && task) {
            reset({
                title: task.title,
                description: task.description,
                priority: task.priority ? (task.priority.charAt(0).toUpperCase() + task.priority.slice(1).toLowerCase()) : 'Medium',
                groupId: task.groupId?._id || task.groupId, // Handle populated or ID
                assigneeId: task.assigneeId?._id || task.assigneeId || "",
                startDate: task.startDate ? new Date(task.startDate).toISOString().split('T')[0] : "",
                dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ""
            });
        }
    }, [isEditMode, task, reset]);

    // Fetch Groups on mount
    useEffect(() => {
        const fetchGroups = async () => {
            try {
                const res = await groupApi.getMyGroups();
                setGroups(res.data || []);

                // Only set default group if NOT in edit mode and no group selected yet
                // And ensure we don't overwrite if form is already dirty/set by reset, but here reset happens in parallel.
                // Safest to only set if we are creating.
                if (!isEditMode && res.data && res.data.length > 0) {
                    setValue("groupId", res.data[0]._id);
                }
            } catch (error) {
                console.error("Failed to load groups", error);
                toast.error("Could not load your groups");
            } finally {
                setLoadingGroups(false);
            }
        };
        fetchGroups();
    }, [isEditMode, setValue]);

    // Fetch Members when Group changes
    useEffect(() => {
        if (!selectedGroupId) {
            setMembers([]);
            return;
        }

        const fetchGroupMembers = async () => {
            setLoadingMembers(true);
            try {
                const res = await groupApi.getDetail(selectedGroupId);
                setMembers(res.data?.users || []);
            } catch (error) {
                console.error("Failed to load members", error);
            } finally {
                setLoadingMembers(false);
            }
        };
        fetchGroupMembers();
    }, [selectedGroupId]);

    const onSubmit = async (data) => {
        if (!data.groupId) {
            toast.error("Please select a group");
            return;
        }

        const payload = {
            ...data,
            // Only set status if creating. Keep existing status on edit.
            status: isEditMode ? task.status : "TODO",
            reporterId: userId,
            assigneeId: data.assigneeId || null,
            priority: data.priority.toUpperCase()
        };

        try {
            if (isEditMode) {
                await taskApi.update(task._id, payload);
                toast.success("Task updated successfully");
            } else {
                await taskApi.create(payload);
                toast.success("Task created successfully");
            }
            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || error.response?.data?.error || "Failed to save task");
        }
    };

    return (
        <Modal show={true} onHide={onClose} centered backdrop="static" size="lg">
            <Modal.Header closeButton>
                <Modal.Title>{isEditMode ? 'Edit Task' : 'Create New Task'}</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <Modal.Body className="p-4">
                    <Row>
                        <Col md={12}>
                            <Form.Group className="mb-3">
                                <Form.Label>Title <span className="text-danger">*</span></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="what needs to be done?"
                                    {...register("title", { required: "Title is required" })}
                                    isInvalid={!!errors.title}
                                    autoFocus={!isEditMode}
                                />
                                <Form.Control.Feedback type="invalid">
                                    {errors.title?.message}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Group <span className="text-danger">*</span></Form.Label>
                                {loadingGroups ? (
                                    <div className="text-muted small"><Spinner size="sm" animation="border" /> Loading groups...</div>
                                ) : groups.length === 0 ? (
                                    <div className="alert alert-warning p-2 small">
                                        You don't have any groups. <Link to="/groups" onClick={onClose}>Create one</Link>.
                                    </div>
                                ) : (
                                    <Form.Select {...register("groupId", { required: "Group is required" })} disabled={isEditMode}>
                                        {groups.map(group => (
                                            <option key={group._id} value={group._id}>{group.name}</option>
                                        ))}
                                    </Form.Select>
                                )}
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Assignee</Form.Label>
                                <Form.Select {...register("assigneeId")} disabled={loadingMembers || members.length === 0}>
                                    <option value="">Unassigned</option>
                                    {members.map(member => (
                                        <option key={member._id} value={member._id}>{member.name || member.email}</option>
                                    ))}
                                </Form.Select>
                                {loadingMembers && <div className="form-text small">Loading members...</div>}
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Start Date</Form.Label>
                                <Form.Control
                                    type="date"
                                    {...register("startDate")}
                                />
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Due Date</Form.Label>
                                <Form.Control
                                    type="date"
                                    {...register("dueDate")}
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Form.Group className="mb-3">
                        <Form.Label>Description</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            placeholder="Add more details..."
                            {...register("description")}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Priority</Form.Label>
                        <div className="d-flex gap-3">
                            {['Low', 'Medium', 'High'].map((p) => (
                                <Form.Check
                                    key={p}
                                    type="radio"
                                    label={p}
                                    value={p}
                                    {...register("priority")}
                                    defaultChecked={p === 'Medium'} // Fallback if regular default value didn't match (for creation)
                                    id={`priority-${p}`}
                                />
                            ))}
                        </div>
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="outline-secondary" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button
                        variant="primary"
                        type="submit"
                        disabled={isSubmitting || groups.length === 0 || loadingGroups}
                        className="d-flex align-items-center gap-2"
                    >
                        {isSubmitting && <Spinner animation="border" size="sm" />}
                        {isSubmitting ? 'Saving...' : (isEditMode ? 'Update Task' : 'Create Task')}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default CreateTaskModal;
