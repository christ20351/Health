import { Request, Response } from "express";
import { doctorSchema } from "../../../schema/doctor.schema";
import { createDoctor } from "../../../model/doctor.model";

export const registerDoctor = async (req: Request, res: Response) => {
  try {
    const body = req.body;
    doctorSchema.parse(body);
    body.userId = req.userId
    body.updatedAt = new Date()
    console.log(body)
    const doctor = await createDoctor(body);
    res.status(201).json({ message: "doctor created successfully", doctor });
  } catch (error) {
    console.error("Error creating doctor:", error);
    res.status(500).json({ error: 'internal server error' });
  }
};
