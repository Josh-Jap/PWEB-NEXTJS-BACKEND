import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { count, error } from "console";

export const dynamic = 'force-dynamic';

export async function GET() {
    try{
        const {data,error} = await supabaseAdmin
        .from('products')
        .select('*');

        if (error) {
            return NextResponse.json({
                success: false,
                message:'gagal mengambil wok yang ngoding bosok',
                error_message:error.message,
                error_code: error.code,
                error_details: error.details

            }, {status: 500});
        }

        return NextResponse.json({
            success:true,
            count: data ? data.length : 0,
            data: data || []
        }, {status: 200});
    } catch (err:any) {
        return NextResponse.json({
            success: false,
            error: err?.message || 'server Crash / Unknown Error'
        }, {status: 500})
    }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Validasi data sederhana di level Gateway
    if (!body.title || typeof body.price !== 'number') {
      return NextResponse.json({
        success: false,
        message: 'Field "title" (string) dan "price" (number) wajib diisi!',
      }, { status: 400 });
    }
    const { data, error } = await supabaseAdmin
      .from('products')
      .insert([
        {
          title: body.title,
          price: body.price,
          stock: body.stock ?? 0,
        },
      ])
      .select();
    if (error) {
      return NextResponse.json({
        success: false,
        message: 'Gagal menambah data ke Supabase',
        error_message: error.message,
      }, { status: 400 });
    }
    return NextResponse.json({
      success: true,
      message: 'Produk berhasil dibuat!',
      data: data[0],
    }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      error: err?.message || 'Invalid JSON request body',
    }, { status: 400 });
  }
}