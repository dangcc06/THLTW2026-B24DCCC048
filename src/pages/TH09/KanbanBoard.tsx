import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, Button, Tag, Typography, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { Task } from '@/models/TH09';
import { getTasks, moveTask } from '@/services/TH09';
import dayjs from 'dayjs';

const { Title } = Typography;

interface ColumnProps {
  title: string;
  tasks: Task[];
  droppableId: string;
}

const TaskCard: React.FC<{ task: Task; index: number }> = ({ task, index }) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'red';
      case 'medium': return 'orange';
      case 'low': return 'green';
      default: return 'blue';
    }
  };

  const isOverdue = dayjs(task.deadline).isBefore(dayjs(), 'day') && task.status !== 'done';

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <Card
            size="small"
            style={{
              marginBottom: 8,
              borderLeft: `4px solid ${isOverdue ? '#ff4d4f' : '#1890ff'}`,
            }}
          >
            <div>
              <Title level={5} style={{ marginBottom: 8 }}>{task.title}</Title>
              <p style={{ marginBottom: 8, fontSize: '14px' }}>{task.description}</p>
              <Space direction="vertical" size="small" style={{ width: '100%' }}>
                <div>
                  <Tag color={getPriorityColor(task.priority)}>
                    {task.priority === 'high' ? 'Cao' : task.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                  </Tag>
                  {isOverdue && <Tag color="red">Quá hạn</Tag>}
                </div>
                <div>
                  Deadline: {dayjs(task.deadline).format('DD/MM/YYYY')}
                </div>
                {task.tags.length > 0 && (
                  <div>
                    {task.tags.map(tag => (
                      <Tag key={tag} size="small">{tag}</Tag>
                    ))}
                  </div>
                )}
              </Space>
            </div>
          </Card>
        </div>
      )}
    </Draggable>
  );
};

const Column: React.FC<ColumnProps> = ({ title, tasks, droppableId }) => (
  <div style={{ flex: 1, margin: '0 8px' }}>
    <Card
      title={`${title} (${tasks.length})`}
      extra={<Button type="text" icon={<PlusOutlined />} size="small" />}
      style={{ height: '100%' }}
    >
      <Droppable droppableId={droppableId}>
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            style={{
              minHeight: 400,
              padding: 8,
            }}
          >
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </Card>
  </div>
);

const KanbanBoard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (destination.droppableId === source.droppableId && destination.index === source.index) {
      return;
    }

    const newStatus = destination.droppableId as Task['status'];
    if (moveTask(draggableId, newStatus)) {
      setTasks(getTasks());
    }
  };

  const todoTasks = tasks.filter(task => task.status === 'todo');
  const inProgressTasks = tasks.filter(task => task.status === 'in-progress');
  const doneTasks = tasks.filter(task => task.status === 'done');

  return (
    <div>
      <h2>Kanban Board</h2>
      <DragDropContext onDragEnd={onDragEnd}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Column title="Cần làm" tasks={todoTasks} droppableId="todo" />
          <Column title="Đang làm" tasks={inProgressTasks} droppableId="in-progress" />
          <Column title="Hoàn thành" tasks={doneTasks} droppableId="done" />
        </div>
      </DragDropContext>
    </div>
  );
};

export default KanbanBoard;