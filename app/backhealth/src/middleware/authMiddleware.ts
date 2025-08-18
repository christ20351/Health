import { NextFunction, Request, Response } from "express";
import { auth } from "../utils/auth";
import { fromNodeHeaders } from "better-auth/node";
import { getOneDoctor } from "../model/doctor.model";
import { getOnePatient } from "../model/patient.model";
import { ownerOfWorkspace } from "../model/workspace.model";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.cookies["better-auth.session_token"];
  if (!authHeader) {
    res.status(401).json({ error: "Unauthenticated" });
    return;
  }
  auth.api
    .getSession({
      headers: fromNodeHeaders(req.headers),
    })
    .then(async (session) => {
      console.log(session?.role);
      // console.log(session?.user.orgId)

      if (!session || !session.user) {
        res.status(401).send("Unauthenticated");
        return;
      }

      req.userId = session.user.id;

      // const userPatient = await getOnePatient(session.user.id);
      // if (userPatient) {
      //   req.user = {
      //     id: session.user.id,
      //     role: "patient",
      //   };

      //   // console.log(req.user)
      //   next();
      //   return;
      // }

      const doctorAdmin = await ownerOfWorkspace(session.user.id);
      if (doctorAdmin) {
        req.user = {
          id: session.user.id,
          role: "Admin-Doctor",
          workspace: doctorAdmin.id,
        };
        next();
        return;
      }

      const userDoctor = await getOneDoctor(session.user.id);
      if (userDoctor) {
        req.user = {
          id: session.user.id,
          role: "doctor",
          workspace: userDoctor.workspaceId,
        };
        next();
        return;
      }

      req.user = {
        id: session.user.id,
        role: "patient",
      };

      // console.log(req.user)

      // return findMemberByemail(session.user.email);
      next();
    })
    .catch((error) => {
      console.error("Error during authentication:", error);
      res.status(401).send("Unauthenticated");
      return;
    });
};
