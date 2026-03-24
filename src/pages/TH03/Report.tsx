import { useState } from 'react';
import { Card, Row, Col, Statistic, Table } from 'antd';
import dayjs from 'dayjs';
import { getData } from '@/models/TH03/TH03';

export default () => {
  const [data] = useState(getData());

  // ===== TỔNG HỢP =====
  const totalBookings = data.bookings.length;

  const completedBookings = data.bookings.filter(
    (b: any) => b.status === 'Hoàn thành'
  ).length;

  const totalRevenue = data.bookings.reduce((sum: number, b: any) => {
    if (b.status !== 'Hoàn thành') return sum;
    const service = data.services.find((s: any) => s.id === b.serviceId);
    return sum + (service?.price || 0);
  }, 0);

  // ===== THEO NGÀY =====
  const bookingByDay: any = {};

  data.bookings.forEach((b: any) => {
    const day = dayjs(b.time).format('YYYY-MM-DD');
    bookingByDay[day] = (bookingByDay[day] || 0) + 1;
  });

  const dayData = Object.keys(bookingByDay).map((d) => ({
    date: d,
    total: bookingByDay[d],
  }));

  // ===== THEO THÁNG =====
  const bookingByMonth: any = {};

  data.bookings.forEach((b: any) => {
    const month = dayjs(b.time).format('YYYY-MM');
    bookingByMonth[month] = (bookingByMonth[month] || 0) + 1;
  });

  const monthData = Object.keys(bookingByMonth).map((m) => ({
    month: m,
    total: bookingByMonth[m],
  }));

  // ===== DOANH THU NHÂN VIÊN =====
  const revenueByEmployee: any = {};

  data.bookings.forEach((b: any) => {
    if (b.status !== 'Hoàn thành') return;

    const service = data.services.find((s: any) => s.id === b.serviceId);
    const emp = data.employees.find((e: any) => e.id === b.employeeId);

    if (!service || !emp) return;

    revenueByEmployee[emp.name] =
      (revenueByEmployee[emp.name] || 0) + service.price;
  });

  const employeeData = Object.keys(revenueByEmployee).map((k) => ({
    key: k,
    name: k,
    revenue: revenueByEmployee[k],
  }));

  // ===== DOANH THU DỊCH VỤ =====
  const revenueByService: any = {};

  data.bookings.forEach((b: any) => {
    if (b.status !== 'Hoàn thành') return;

    const service = data.services.find((s: any) => s.id === b.serviceId);
    if (!service) return;

    revenueByService[service.name] =
      (revenueByService[service.name] || 0) + service.price;
  });

  const serviceData = Object.keys(revenueByService).map((k) => ({
    key: k,
    name: k,
    revenue: revenueByService[k],
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* ===== STATISTIC ===== */}
      <Row gutter={16}>
        <Col span={8}>
          <Card>
            <Statistic title="Tổng lịch hẹn" value={totalBookings} />
          </Card>
        </Col>

        <Col span={8}>
          <Card>
            <Statistic title="Đã hoàn thành" value={completedBookings} />
          </Card>
        </Col>

        <Col span={8}>
          <Card>
            <Statistic
              title="Tổng doanh thu"
              value={totalRevenue}
              suffix="VNĐ"
            />
          </Card>
        </Col>
      </Row>

      {/* ===== THEO NGÀY ===== */}
      <Card title="Số lượng lịch theo ngày">
        <Table
          rowKey="date"
          dataSource={dayData}
          columns={[
            { title: 'Ngày', dataIndex: 'date' },
            { title: 'Số lượng', dataIndex: 'total' },
          ]}
        />
      </Card>

      {/* ===== THEO THÁNG ===== */}
      <Card title="Số lượng lịch theo tháng">
        <Table
          rowKey="month"
          dataSource={monthData}
          columns={[
            { title: 'Tháng', dataIndex: 'month' },
            { title: 'Số lượng', dataIndex: 'total' },
          ]}
        />
      </Card>

      {/* ===== NHÂN VIÊN ===== */}
      <Card title="Doanh thu theo nhân viên">
        <Table
          dataSource={employeeData}
          columns={[
            { title: 'Nhân viên', dataIndex: 'name' },
            { title: 'Doanh thu', dataIndex: 'revenue' },
          ]}
        />
      </Card>

      {/* ===== DỊCH VỤ ===== */}
      <Card title="Doanh thu theo dịch vụ">
        <Table
          dataSource={serviceData}
          columns={[
            { title: 'Dịch vụ', dataIndex: 'name' },
            { title: 'Doanh thu', dataIndex: 'revenue' },
          ]}
        />
      </Card>
    </div>
  );
};