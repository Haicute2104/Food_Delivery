import { Request, Response } from "express";
import Account from "../../models/account.model";
import md5 from "md5"
import Role from "../../models/role.model";

export const create = async (req: Request, res: Response) => {
  try {
    const fullName: string = req.body.fullName;
    const email: string = req.body.email;
    const password: string = req.body.password;
    const phone: string = req.body.phone;
    const role_id: string = req.body.role_id;

    const exitsEmail = await Account.findOne({
      email: email,
      deleted: false
    });

    if (exitsEmail) {
      return res.json({
        code: 400,
        message: "Email đã tồn tại."
      })
    }

    const account = new Account({
      fullName: fullName,
      email: email,
      password: md5(password),
      phone: phone,
      role_id: role_id
    })

    await account.save();
    return res.json({
      code: 200,
      message: "Thêm tài khoản nhân viên thành công."
    })
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận vui lòng thử lại."
    })
  }

}

export const edit = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id;
    if(req.body.password){
      req.body.password = md5(req.body.password);
    }

    await Account.updateOne(
      {
        _id: id
      },
      req.body
    );

    return res.json({
      code: 200,
      message: "Đã cập nhật thông tin"
    })
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận vui lòng thử lại."
    })
  }

}

export const remove = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id;
    await Account.updateOne(
      {
        _id: id
      },
      {
        deleted: true,
        deletedAt: Date.now()
      }
    );
    return res.json({
      code: 200,
      message: "Đã xóa tài khoản thành công."
    })
  } catch (error) {
    return res.json({
      code: 400,
      message: "Hệ thống đang bận vui lòng thử lại."
    })
  }

}

export const detail = async (req: Request, res: Response) => {
  try {
    const user = req["user"];
    const role = await Role.findOne({
      _id: user.role_id
    })
    return res.json({
      message:"Thành công",
      code: 200,
      user: user,
      role: role
    })
  } catch (error) {
     return res.json({
      code: 400,
      message: "Hệ thống đang bận! Vui lòng thử lại"
    })
  }
  
}

export const index = async (req: Request, res: Response) => {
  try {
    const accounts = await Account.find({
    deleted: false
  }).populate("role_id").select("-password");
  return res.json({
    code: 200,
    accounts: accounts,
    message: "Thành công"
  })
  } catch (error) {
     return res.json({
      code: 400,
      message: "Hệ thống đang bận! Vui lòng thử lại"
    })
  }
}