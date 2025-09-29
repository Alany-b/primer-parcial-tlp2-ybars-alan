import { Schema, model } from "mongoose";
const ObjectId= Schema.Types.ObjectId;
// TODO: completar relaciones embebidas y referenciadas

const AssetSchema = new Schema(
  {
    inventoryNumber: { type: String, required: true, unique: true },
    description: {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 500,
    },
    brand: { type: String, required: true, minlength: 2, maxlength: 100 },
    model: { type: String, required: true, minlength: 2, maxlength: 100 },
    status: {
      type: String,
      enum: ["good", "regular", "bad", "out_of_service"],
      default: "good",
    },
    acquisitionDate: { type: Date, required: true },
    acquisitionValue: { type: Number, required: true, min: 0 },
    // ! FALTA COMPLETAR ACA
     responsible: {
        type: ObjectId,
        required: true,
        ref: "user"
    },
    categories: {
        type: [ObjectId],
        ref: "category",
        default: []
    }
  },
  { timestamps: true,
    toJSON:{virtuals:true}
   }
);
//Virtual para traer las categorías 
  AssetSchema.virtual("categories",
     { ref: "Category", 
       localField: "_id", foreignField: "assets", 
 });

export const AssetModel = model("Asset", AssetSchema);
