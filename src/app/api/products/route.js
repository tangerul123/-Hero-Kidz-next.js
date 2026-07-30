import { dbConnect, collections } from "@/app/lib/dbConnect";
import { NextResponse } from "next/server";

export async function GetProduct() {
  try {
    const collection = await dbConnect(collections.PRODUCTS);

    const products = await collection.find({}).toArray();

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}