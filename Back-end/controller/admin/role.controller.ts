import { Request, Response } from "express";
import Role from "../../models/role.model";

export const index = async (req: Request, res: Response) => {
  try {
    const roles = await Role.find({
      deleted: false
    })
    return res.json({
      code: 200,
      roles: roles
    })
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận! Vui lòng thử lại"
    })
  }
}

export const create = async (req: Request, res: Response) => {
  try {
    const title: string = req.body.title;
    const description: string = req.body.description;

    const role = new Role({
      title: title,
      description: description
    });

    await role.save();
    return res.json({
      code: 200,
      message: "Thêm quyền thành công"
    })
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận! Vui lòng thử lại"
    })
  }
}

export const edit = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id;

    const result = await Role.updateOne(
      {
        _id: id,
      },
      req.body
    );
    if (!result) {
      return res.json({
        code: 400,
        message: "Cập nhật thất bại vui lòng thử lại"
      })
    }

    return res.json({
      code: 200,
      message: "Cập nhật thành công",
    })
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận! Vui lòng thử lại"
    })
  }

}

export const remove = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id;
    const result = await Role.updateOne(
      {
        _id: id
      },
      {
        deleted: true,
        deletedAt: Date.now()
      }
    )
    if (!result) {
      return res.json({
        code: 400,
        message: "Xóa thất bại vui lòng thử lại"
      })
    }

    return res.json({
      code: 200,
      message: "Xóa quyền thành công",
    })
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận! Vui lòng thử lại"
    })
  }
}

//Phân quyền
// {
//   "permissions": [
//     {
//       "id": "64abc...",
//       "permissions": ["create", "delete", "update"]
//     },
//     {
//       "id": "64def...",
//       "permissions": ["read"]
//     }
//   ]
// }
export const permissions = async (req: Request, res: Response) => {

  try {
    type PermissionItem = {
      id: string;
      permissions: string[];
    };

    const permissions: PermissionItem[] = req.body.permissions;
    // console.log(permissions)
    for (const item of permissions) {
      await Role.updateOne(
        { _id: item.id },
        { permission: item.permissions }
      );
    }

    return res.json({
      code: 200,
      message: "Cập nhật phân quyền thành công"
    });
  } catch (error) {
    return res.status(400).json({
      code: 400,
      message: "Có lỗi xảy ra khi cập nhật phân quyền"
    });
  }
};
