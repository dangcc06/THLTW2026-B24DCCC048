import { useState } from 'react';
import {
  Card,
  InputNumber,
  Button,
  Space,
  Statistic,
  Row,
  Col,
  Table,
  Tag,
  Modal,
  message,
} from 'antd';
import { createGame, checkGuess, GameState } from '@/models/BTH1/BTH1';

const BTH1 = () => {
  const [game, setGame] = useState<GameState>(createGame());
  const [guess, setGuess] = useState<number | null>(null);

  const handleGuess = () => {
    if (!guess) {
      message.warning('Vui lòng nhập số');
      return;
    }

    const newState = checkGuess(guess, game);
    setGame(newState);
    setGuess(null);

    const last = newState.history[newState.history.length - 1];

    if (last.result === 'correct') {
      Modal.success({
        title: '🎉 Chúc mừng!',
        content: 'Bạn đã đoán đúng!',
      });
    } else if (newState.gameOver) {
      Modal.error({
        title: 'Hết lượt!',
        content: `Số đúng là ${game.randomNumber}`,
      });
    }
  };

  const resetGame = () => {
    setGame(createGame());
    message.success('Đã bắt đầu trò chơi mới');
  };

  const renderResult = (result: string) => {
    if (result === 'low') return <Tag color="blue">Quá thấp</Tag>;
    if (result === 'high') return <Tag color="orange">Quá cao</Tag>;
    return <Tag color="green">Chính xác</Tag>;
  };

  const columns = [
    {
      title: 'Lần đoán',
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: 'Số đã đoán',
      dataIndex: 'value',
    },
    {
      title: 'Kết quả',
      dataIndex: 'result',
      render: (result: string) => renderResult(result),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Card title="🎮 Bài Thực Hành 1 - Đoán Số">
        <Row gutter={16}>
          <Col span={12}>
            <Statistic title="Lượt còn lại" value={game.remainingTurns} />
          </Col>
          <Col span={12}>
            <Statistic title="Số lần đã đoán" value={game.history.length} />
          </Col>
        </Row>

        <Space style={{ marginTop: 20 }}>
          <InputNumber
            min={1}
            max={100}
            value={guess ?? undefined}
            onChange={(value) => setGuess(value)}
            disabled={game.gameOver}
            placeholder="Nhập số 1-100"
          />
          <Button
            type="primary"
            onClick={handleGuess}
            disabled={game.gameOver}
          >
            Đoán
          </Button>

          <Button onClick={resetGame}>Chơi lại</Button>
        </Space>

        <Table
          style={{ marginTop: 24 }}
          rowKey="id"
          columns={columns}
          dataSource={game.history}
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default BTH1;