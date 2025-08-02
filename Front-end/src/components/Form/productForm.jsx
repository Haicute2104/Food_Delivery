import { UploadOutlined } from "@ant-design/icons";
import {
  Button, Col, Form, Input, Radio, Row, Select, Upload
} from "antd";
import { useEffect } from "react";

const { TextArea } = Input;
const { Option } = Select;

function ProductForm({ onFinish, initialValues = {}, loading, buttonText = "Thêm sản phẩm", categories = [] }) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    }
  }, [initialValues]);

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={(values) => onFinish(values, form)} // truyền form ra ngoài để reset nếu cần
    >
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            label="Tên món ăn"
            name="name"
            rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm!' }]}
          >
            <Input />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="Danh mục"
            name="category"
            rules={[{ required: true, message: 'Vui lòng chọn danh mục!' }]}
          >
            <Select style={{ width: "100%" }} placeholder="Chọn danh mục">
              {categories.map((item, index) => (
                <Option key={index} value={item._id}>{item.name}</Option>
              ))}
            </Select>
          </Form.Item>
        </Col>
      </Row>

      <Form.Item
        name="description"
        label="Mô tả"
        rules={[{ required: true, message: 'Vui lòng nhập mô tả sản phẩm!' }]}
      >
        <TextArea rows={6} />
      </Form.Item>

      <Row gutter={16}>
        <Col span={8}>
          <Form.Item
            label="Giá sản phẩm"
            name="price"
            rules={[{ required: true, message: 'Vui lòng nhập giá sản phẩm!' }]}
          >
            <Input min={0} />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item
            label="Giảm giá %"
            name="discount"
          >
            <Input min={0} max={100} />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item
            label="Số lượng"
            name="stock"
            rules={[{ required: true, message: 'Vui lòng nhập số lượng!' }]}
          >
            <Input min={0} />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item
        name="images"
        label="Hình ảnh"
        valuePropName="fileList"
        getValueFromEvent={(e) => Array.isArray(e) ? e : e?.fileList}
      >
        <Upload
          name="image"
          listType="picture"
          multiple
          maxCount={3}
          beforeUpload={() => false}
        >
          <Button icon={<UploadOutlined />}>Tải ảnh lên</Button>
        </Upload>
      </Form.Item>

      <Form.Item
        name="status"
        label="Trạng thái"
        rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
      >
        <Radio.Group>
          <Radio value="active">Hoạt động</Radio>
          <Radio value="inactive">Dừng hoạt động</Radio>
        </Radio.Group>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>
          {buttonText}
        </Button>
      </Form.Item>
    </Form>
  );
}

export default ProductForm;
