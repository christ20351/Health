import { Request, Response } from "express";
import { doctorSchema } from "../../../schema/doctor.schema";
import { createWorkspace, getOneWorkspace } from "../../../model/workspace.model";
import { workSpaceZ } from "../../../schema/workspace.schema";

export const registerWorkspace = async (req: Request, res: Response) => {
  try {
    const body = req.body;
    workSpaceZ.parse(body);
    body.adminId = req.userId;
    body.updatedAt = new Date();
    console.log(body);
    const workspace = await getOneWorkspace(body.name , req.userId)
    if(workspace){
      res.status(400).json({ message: "Vous avez deja cree ce workspace" });
    }

    const doctor = await createWorkspace(body);
    res.status(201).json({ message: "workspace created successfully", doctor });
  } catch (error) {
    console.error("Error creating workspace:", error);
    res.status(500).json({ error: "internal server error" });
  }
};
