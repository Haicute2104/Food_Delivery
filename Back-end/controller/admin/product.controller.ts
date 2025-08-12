import { Request, Response } from "express";
import Product from "../../models/product.model";

export const index = async (req: Request, res: Response) => {
  const find : Record<string, any> = {
    deleted: false
  }
  const fillterKey = req.query.fillterKey as string;
  const fillterValue = req.query.fillterValue as string;
  if(fillterKey && fillterValue){
    find[fillterKey] = fillterValue;
  }

  const sortKey = req.query.sortKey as string;
  const sortValue = req.query.sortValue as string;

  const sort : Record<string, any> = {};

  if(sortKey && sortValue) {
    sort[sortKey] = sortValue;
  }

  const products = await Product.find(find).sort(sort);
  return res.json({
    code: 200,
    products: products
  })
}

export const detail = async (req: Request, res: Response) => {
  const id: string = req.params.id;

  if (id) {
    const infoProduct = await Product.findOne({
      _id: id,
      deleted: false
    })
    return res.json({
      code: 200,
      infoProduct: infoProduct
    })
  }
  else {
    return res.json({
      code: 400,
      messsage: "Không tìm thấy sản phẩm"
    })
  }

}

export const create = async (req: Request, res: Response) => {
  try {
    const product = new Product(req.body);
    await product.save();
    return res.json({
      code: 200,
      product: product,
      message: "Thêm sản phẩm thành công"
    })
  } catch (error) {
    return res.json({
      code: 400,
      message: "Thêm sản phẩm thất bại. Vui lòng thử lại"
    })
  }

}

export const edit = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id;
    if (id) {
      await Product.updateOne(
        {
          _id: id
        },
        req.body
      );

      return res.json({
        code: 200,
        message: "Cập nhật thành công"
      })
    }
    else {
      return res.json({
        code: 400,
        message: "Thông tin chỉnh sửa không hợp lệ."
      })
    }
  } catch (error) {
    return res.json({
      code: 400,
      message: "Chỉnh sửa thất bại! Vui lòng thử lại"
    })
  }

}

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id;
    if (id) {
      await Product.updateOne(
        {
          _id: id
        },
        {
          deleted: true,
          deleteAt: Date.now()
        }
      )
      return res.json({
        code: 200,
        message: "Xóa thành công"
      })
    }
  } catch (error) {
    return res.json({
      code: 400,
      message: "Xóa thất bại! Vui lòng thử lại"
    })
  }
}

export const changeStatus = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id;
    const status: string = req.params.status;
    if (id) {
      await Product.updateOne(
        {
          _id: id
        },
        {
          status: status
        }
      )
      return res.json({
        code: 200,
        message: "Cập nhật trạng thái thành công"
      })
    }
    else {
      return res.json({
        code: 400,
        message: "Thông tin sản phẩm không hợp lệ."
      })
    }
  } catch (error) {
    return res.json({
      code: 400,
      message: "Chỉnh sửa thất bại! Vui lòng thử lại"
    })
  }
}

export const changeMulti = async (req: Request, res: Response) => {
  try {
    enum Key {
      STATUS = "status",
      DELETE = "delete"
    }
    const ids: string[] = req.body.ids;
    const key: string = req.body.key;
    const value: string = req.body.value;

    switch (key) {
      case Key.STATUS:
        await Product.updateMany(
          {
            _id: { $in: ids }
          },
          {
            status: value
          }
        )
        return res.json({
          code: 200,
          message: "Cập nhật trạng thái nhiều sản phẩm thành công"
        })
      case Key.DELETE:
        await Product.updateMany(
          {
            _id: { $in: ids }
          },
          {
            deleted: true,
            deleteAt: Date.now
          }
        )
        return res.json({
          code: 200,
          message: "Xóa nhiều sản phẩm thành công"
        })
      default:
        break;
    }
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận. Vui lòng thử lại sau."
    })
  }
}