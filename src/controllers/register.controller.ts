import type {Request, Response} from "express";


export default async function registerController(_req: Request, res: Response) {
    res.status(200).json({
        status: "success",
        message: "Hello World!",
    })
}