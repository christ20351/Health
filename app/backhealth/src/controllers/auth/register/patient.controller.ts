import { Request, Response } from "express";
import { patientZ } from "../../../schema/auth.schema";
import { createPatient } from "../../../model/patient.model";

export const registerPatient = async (req: Request, res: Response) => {
  try {
    const body = req.body;
    patientZ.parse(body);
    body.userId = req.userId
    body.updatedAt = new Date()
    console.log(body)
    const patient = await createPatient(body)
    res.status(201).json({ message: "patient created successfully", patient });
  } catch (error) {
    console.log(error)
    res.status(500).json({error:'internal server error'})
  }
};
