import { Schema, model } from "mongoose";
// const objectId= objectId.Schema.type
// TODO: configurar el virtuals para el populate inverso con assets

const CategorySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      minlength: 3,
      maxlength: 100,
    },
    description: { type: String, maxlength: 500 },
  },
  { timestamps: true ,
   toJSON: {virtuals:true}
  }
);

// ! FALTA COMPLETAR ACA

// POPULATES INVERSOS
userSchema.virtual("assets", {
  ref: "assets",
  localField: "_id",
  foreignField: "author",
  justOne: false,
});

userSchema.set("toJSON", { virtuals: true });

export const CategoryModel = model("Category", CategorySchema);
