import { model, Schema } from "mongoose";
import { NUMBER } from "sequelize";
// TODO: completar relacion embebida y configurar el virtuals para el populate inverso con assets

const UserSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      minlength: 3,
      maxlength: 20,
    },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["secretary", "administrator"],
      default: "secretary",
    },
    deletedAt: { type: Date, default: null },

    // ! FALTA COMPLETAR ACA
    profile: {
      employee_number: { 
      type: String,
      unique: true,
      required:true,
      },
      first_name: {
        type: String,
        required:true,
        minlength: 2,
        maxlength: 50,
      },
      last_name: {
        type: String,
        required:true,
        minlength: 2,
        maxlength: 50,
      },
      phone: {
        type: String,
        required: false,
      },


    },
    deletedAt:{
      type:Date,
      default: null
    }

  },
  { timestamps: true ,
    versionKey:false,
    toJSON: {virtuals:true}
  }
)
// ! FALTA COMPLETAR ACA
//SOFT DELETE
UserSchema.methods.softDelete = async function softDelete() {
    return await this.updateOne({deletedAt: Date.now()})
}
 //CASCADE ELIMINATION
 UserSchema.pre("findByIdAndUpdate", async (doc) => {
  if (!doc) return;

  if (doc.deletedAt !== null) {
    const AssetModel = model("assets");
    const CategoryModel = model("Categories");

    await AssetModel.deleteMany({ author: doc._id });
    await CategoryModel.deleteMany({ author: doc._id });
  }
});
// POPULATES INVERSOS
UserSchema.virtual("assets", {
  ref: "Asset",
  localField: "_id",
  foreignField: "responsible",
  justOne: false,
});

UserSchema.set("toJSON", { virtuals: true });


export const UserModel = model("User", UserSchema);
