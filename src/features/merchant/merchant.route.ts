import { Router } from "express";
import multer from "multer";
import {
  addMerchant,
  getMerchantById,
  addMerchantRating,
  getAllMerchant,
  getUserMerchant,
  getDisplayMerchant,
  getMerchantByType,
} from "./merchant.controller";
import { verifyToken } from "../../middleware/verifyToken";
import { addMerchantSchema } from "./merchant.schema";
import { validate } from "../../middleware/validate";
import { addMerchantRatingSchema } from "./merchant.schema";

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get("/all-data", getAllMerchant);
router.get("/display", getDisplayMerchant);
router.get("/user", verifyToken, getUserMerchant);
router.get("/type/:type", getMerchantByType);
router.get("/:merchant_id", getMerchantById);

router.post(
  "/register",
  verifyToken,
  upload.fields([
    { name: "profile_photo", maxCount: 1 },
    { name: "banner_img", maxCount: 1 },
    { name: "gallery_photos", maxCount: 6 },
  ]),
  validate(addMerchantSchema, "body"),
  addMerchant
);
router.post(
  "/rating/:merchant_id",
  verifyToken,
  validate(addMerchantRatingSchema, "body"),
  addMerchantRating
);

export default router;
