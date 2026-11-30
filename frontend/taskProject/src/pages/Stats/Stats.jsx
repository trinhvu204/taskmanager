import { useState, useEffect } from "react";
import { taskApi } from "../../api/taskApi";
import Loader from "../../components/loader";
import { Container, Row, Col, Card, ProgressBar } from 'react-bootstrap';

const Stats = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadStats = async () => {
            try {
                const res = await taskApi.getAll();
                setTasks(res.data?.data || []);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        loadStats();
    }, []);

    if (loading) return <Loader />;

    const total = tasks.length;
    const done = tasks.filter(t => t.status === "DONE").length;
    const inProgress = tasks.filter(t => t.status === "IN_PROGRESS").length;
    const todo = tasks.filter(t => t.status === "TODO").length;

    return (
        <Container fluid>
            <h2 className="mb-4 text-primary fw-bold">Project Dashboard</h2>

            <Row className="mb-4 g-3">
                <Col md={3}>
                    <StatCard title="Total Tasks" count={total} bg="primary" icon="📝" />
                </Col>
                <Col md={3}>
                    <StatCard title="To Do" count={todo} bg="secondary" icon="☕" />
                </Col>
                <Col md={3}>
                    <StatCard title="In Progress" count={inProgress} bg="warning" icon="🚧" text="dark" />
                </Col>
                <Col md={3}>
                    <StatCard title="Completed" count={done} bg="success" icon="✅" />
                </Col>
            </Row>

            <Card className="shadow-sm border-0">
                <Card.Body>
                    <Card.Title className="mb-3 fw-bold">Task Distribution</Card.Title>
                    <ProgressBar className="mb-2" style={{ height: '20px' }}>
                        <ProgressBar variant="secondary" now={(todo / total) * 100} key={1} />
                        <ProgressBar variant="warning" now={(inProgress / total) * 100} key={2} />
                        <ProgressBar variant="success" now={(done / total) * 100} key={3} />
                    </ProgressBar>
                    <div className="d-flex gap-3 text-muted small mt-2">
                        <span className="d-flex align-items-center"><div className="bg-secondary rounded-circle me-1" style={{ width: 10, height: 10 }}></div> Todo</span>
                        <span className="d-flex align-items-center"><div className="bg-warning rounded-circle me-1" style={{ width: 10, height: 10 }}></div> In Progress</span>
                        <span className="d-flex align-items-center"><div className="bg-success rounded-circle me-1" style={{ width: 10, height: 10 }}></div> Done</span>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
};

const StatCard = ({ title, count, bg, icon, text = 'white' }) => (
    <Card bg={bg} text={text} className="h-100 shadow-sm border-0">
        <Card.Body className="d-flex align-items-center justify-content-between">
            <div>
                <div className="opacity-75 small text-uppercase fw-bold">{title}</div>
                <div className="display-4 fw-bold">{count}</div>
            </div>
            <div className="display-4 opacity-50">{icon}</div>
        </Card.Body>
    </Card>
);

export default Stats;
