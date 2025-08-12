import { Request, Response } from "express";
import Category from "../../models/category.model";

export const index = async (req: Request, res: Response) => {
  const categories = await Category.find({
    deleted: false
  });
  return res.json({
    code: 200,
    categories: categories
  })
}

export const detail = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id;
  if(id){
    const category = await Category.findOne({
      _id: id,
      deleted: false
    });

    return res.json({
      code: 200,
      message: "Thành công",
      category: category
    })
  }
  else{
     return res.json({
      code: 400,
      message: "ID không hợp lệ",
    })
  }
  } catch (error) {
     return res.json({
      code: 400,
      message: "Hệ thống đang bận vui lòng thử lại",
    })
  }
}

export const create = async (req: Request, res: Response) => {
  try {
    const name: string = req.body.name;
    const description: string = req.body.description;
    const image: string = req.body.image;
    const category = new Category({
      name: name,
      description: description,
      image: image
    });
    category.save();
    return res.json({
      code: 200,
      message: "Thêm danh mục thành công"
    })
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận vui lòng thử lại"
    })
  }
}

export const edit = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id;
    if (id) {
      await Category.updateOne({
        _id: id
      }, req.body);

      return res.json({
        code: 200,
        message: "Cập nhật danh mục thành công"
      })
    }
    else {
      return res.json({
        code: 400,
        message: "Không tồn tại danh mục sản phẩm"
      });
    }
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận vui lòng thử lại"
    });
  }
}

export const remove = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id;
    if (id) {
      await Category.updateOne(
        {
          _id: id
        },
        {
          deleted: true,
          deleteAt: Date.now()
        }
      );

      return res.json({
        code: 200,
        message: "Xóa danh mục thành công"
      })
    }
    else {
      return res.json({
        code: 400,
        message: "Không tồn tại danh mục sản phẩm"
      });
    }
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận vui lòng thử lại"
    });
  }
}