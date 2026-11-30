import { useState, useEffect, useContext } from "react";
import { groupApi } from "../../api/taskApi";
import { AuthContext } from "../../contexts/AuthContext";
import { Container, Row, Col, Card, Button, Modal, Form, Spinner } from 'react-bootstrap';
import toast from "react-hot-toast";

const GroupList = () => {
    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        fetchGroups();
    }, []);

    const fetchGroups = async () => {
        try {
            const res = await groupApi.getMyGroups();
            setGroups(res.data || []);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load groups");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container fluid>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-dark mb-1">My Groups</h2>
                    <p className="text-muted small">Collaborate with your team</p>
                </div>
                <Button variant="primary" onClick={() => setShowModal(true)}>
                    + New Group
                </Button>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <Spinner animation="border" variant="primary" />
                </div>
            ) : (
                <Row className="g-4">
                    {groups.length === 0 ? (
                        <Col xs={12}>
                            <div className="text-center py-5 bg-white rounded border border-dashed text-muted">
                                <h5>No groups found</h5>
                                <p>Create a group to start managing tasks together.</p>
                            </div>
                        </Col>
                    ) : (
                        groups.map(group => (
                            <Col key={group._id} md={6} lg={4}>
                                <Card className="h-100 shadow-sm border-0 group-card hover-shadow transition-all">
                                    <Card.Body>
                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                            <div className="bg-primary bg-opacity-10 text-primary p-2 rounded">
                                                <span className="fs-4">👥</span>
                                            </div>
                                            {/* <span className="badge bg-light text-dark">Admin</span> */}
                                        </div>
                                        <Card.Title className="fw-bold">{group.name}</Card.Title>
                                        <Card.Text className="text-muted small">
                                            Created at: {new Date(group.createdAt).toLocaleDateString()}
                                        </Card.Text>
                                        <div className="d-flex align-items-center gap-2 mt-4 pt-3 border-top">
                                            <div className="d-flex">
                                                {/* Placeholder for members avatars */}
                                                <div className="bg-secondary rounded-circle border border-white d-flex align-items-center justify-content-center text-white small" style={{ width: 30, height: 30 }}>You</div>
                                            </div>
                                            <small className="text-muted ms-auto">1 Member</small>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))
                    )}
                </Row>
            )}

            <CreateGroupModal
                show={showModal}
                onHide={() => setShowModal(false)}
                onSuccess={() => { fetchGroups(); setShowModal(false); }}
            />
        </Container>
    );
};

const CreateGroupModal = ({ show, onHide, onSuccess }) => {
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await groupApi.create({ name });
            toast.success("Group created!");
            setName("");
            onSuccess();
        } catch (error) {
            console.error(error);
            toast.error("Failed to create group");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Create New Group</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <Form.Group>
                        <Form.Label>Group Name</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="e.g. Marketing Team"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={onHide}>Cancel</Button>
                    <Button variant="primary" type="submit" disabled={loading}>
                        {loading ? 'Creating...' : 'Create Group'}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default GroupList;
