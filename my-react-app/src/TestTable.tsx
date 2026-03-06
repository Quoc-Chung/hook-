import React from "react";
import { Table, Button, Space } from "antd";

const TestTable = () => {
  const columns = [
    {
      title: "Tên",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Tuổi",
      dataIndex: "age",
      key: "age",
    },
    {
      title: "Thao Tác",
      key: "action",
      render: (text: any, record: {key: any;}) => {
        const id = Number(record.key);

        // Nếu ID chẵn
        if (id % 2 === 0) {
          return (
            <Space>
              <Button type="primary">Thêm</Button>
              <Button type="default">Sửa</Button>
            </Space>
          );
        }

        // Nếu ID lẻ
        return (
          <Button danger>Xóa</Button>
        );
      },
    },
  ];

  const data = [
    { key: "1", name: "Chung", age: 22 },
    { key: "2", name: "An", age: 25 },
    { key: "3", name: "Chung Ba", age: 22 },
    { key: "4", name: "An Bốn", age: 25 },
    { key: "5", name: "Chung Năm", age: 22 },
    { key: "6", name: "An Sáu", age: 25 },
    { key: "7", name: "Chung Bảy", age: 22 },
    { key: "8", name: "An Tám", age: 25 },
  ];

  return (
    <div>
      <h1>Bảng Danh Sách Dữ Liệu</h1>
      <Table
        columns={columns}
        dataSource={data}
        pagination={{ pageSize: 3 }}
      />
    </div>
  );
};

export default TestTable;