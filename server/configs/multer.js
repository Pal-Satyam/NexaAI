import e from "express";
import multer from "multer";

const storage = multer.diskStorage({});

export const upload = multer({ storage});