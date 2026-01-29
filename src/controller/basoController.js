const db=require('../config/db')

const getProduct=async (req,res)=>{
    try {
         const [data]=await db.execute(`select * from product`) 
    res.status(200).json({
        massage: 'data berhasil di get',
        data: data
    })
    } catch (error) {
        next(error)
    }
}
const getProductById=async (req,res)=>{
    try {
        const {id}=req.params;
         const [data]=await db.execute(`select * from product where id=?`, [id]) 
         if(rows.length === 0){
            return res.status(404).json({
                status: 'error',
                massage: 'data tidak ditemukan'
            })
         }
    return res.status(200).json({
            status: 'sucsess',
            massage: 'berhasil get data',
            data: data
    })
    } catch (error) {
        next(error)
    }
}

const postProduct=async (req,res)=>{
    try {
        const {nama,harga}=req.body
         if(!nama || !harga){
            return res.status(400).json({
                massage: 'nama dan harga wajib di isi'
            })
        }

        if(isNAN(harga)){
            return res.status(400).json({
                massage: 'harga harus berupa angka'
            })
        }

        await db.execute('insert into product (nama,harga) values(?,?)', [nama,harga])
    res.status(200).json({
        massage: 'data berhasil di post',
        
    })
    } catch (error) {
        next(error)
    }
}

const putProduct=async (req,res)=>{
    try {
        const {id}= req.params
        const {nama,harga}=req.body

        if(!nama || !harga){
            return res.status(400).json({
                massage: 'nama dan harga wajib di isi'
            })
        }

        if(isNAN(harga)){
            return res.status(400).json({
                massage: 'harga harus berupa angka'
            })
        }

        await db.execute('UPDATE product SET nama=?, harga=? WHERE id = ?', [nama,harga,id])
    res.status(200).json({
        status: 'sucsess',
        massage: 'data berhasil di update'
    })
    } catch (error) {
        next(error)
    }
}

const deleteProduct=async (req,res)=>{
    try {
        const {id}= req.params
        await db.execute('DELETE FROM product WHERE id= ?', [id])
        res.status(200).json({
        massage: `data dengan ${id} berhasil di hapus`,
    })
    } catch (error) {
       next(error)
    }
    
}

module.exports={
    getProduct,
    getProductById,
    postProduct,
    putProduct,
    deleteProduct
}