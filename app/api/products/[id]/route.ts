import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { title } from "process";
type Params = {
    params: Promise<{ id: string }>;

};

export async function GET(request: Request, { params }: Params) {
    const { id } = await params;
    const { data, error } = await supabaseAdmin
        .from('products')
        .select('*')
        .eq('id', id)
        .single();
    if (error || !data) {
        return NextResponse.json({ success: false, error: 'Produk tidak ditemukan' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data }, { status: 200 });
}

export async function PUT(request: Request, {params}: Params) {
    try{
        const { id } = await params;
        const body = await request.json();
        const {data,error} = await supabaseAdmin
        .from('products')
        .update({
            title:body.title,
            price:body.price,
            stock:body.stock,
        })
        .eq('id',id)
        .select();
        if (error || data.length === 0) {
            return NextResponse.json({
                success:false,error: 'gagal update atau produk tidak ditemukan'
            },{status:400});
        }

        return NextResponse.json({
            success:true,
            message: 'Produk berhasil diperbarui',
            data: data[0],
        });

    }catch (err:any ) {
        return NextResponse.json({success: false,error: 'Invalid payload'},{status:400});

    }


}

export async function DELETE(request: Request, {params}: Params) {
    const {id} = await params;
    const {data,error} = await supabaseAdmin
    .from('products')
    .delete()
    .eq('id',id)
    .select();

    if (error || data.length === 0) {
        return NextResponse.json({
            success: false,error:'produk tidak ditemukan/gagal dihapus'
        },{status:404});

    }
    return NextResponse.json({success: true,message: 'produk berhasil dihapus'},
        {status:200}
    );

    
}