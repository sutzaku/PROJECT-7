const db=require('../config/db')
const bcrypt=require("bcrypt")

const getUser=async (req,res)=>{
    try {
         const [data]=await db.execute(`select * from users`) 
    res.status(200).json({
        massage: 'data berhasil di get',
        data: data
    })
    } catch (error) {
        throw error
    }
}
const getUserByID=async (req,res)=>{
    try {
        const {id}=req.params;
         const [data]=await db.execute(`select * from users where id=?`, [id]) 
    res.status(200).json({
        massage: 'data berhasil di get by id',
        data: data
    })
    } catch (error) {
        throw error
    }
}

const register=async (req,res)=>{
    try {
        const {nama,email,password,role}=req.body

        if(!nama || !password)
            return res.status(400).json({
                    status: 'error',
                    massage: 'nama dan password wajib di isi'
            })
            const hashedPassword= await bcrypt.hash(password, 10)

            await db.execute('insert into users (nama,email,password,role) values (?,?,?,?)', [nama,email,hashedPassword,role])

            return res.status(201).json({
                status: 'berhasil',
                massage: 'registrasi berhasil'
            })
        
    } catch (error) {
        next(error)
    }
}



const putUser=async (req,res)=>{
    try {
        const {id}= req.params
        const {nama,email,password,role}=req.body
        await db.execute('UPDATE users SET nama=?, email=?, password=?, role=? WHERE id = ?', [nama,email,password,role,id])
    res.status(200).json({
        massage: 'data berhasil di update',
    })
    } catch (error) {
        throw error
    }
}

const deleteUser=async (req,res)=>{
    try {
        const {id}= req.params
        await db.execute('DELETE FROM users WHERE id= ?', [id])
        res.status(200).json({
        massage: `data dengan ${id} berhasil di hapus`,
    })
    } catch (error) {
        console.error(error)
    }
    
}

module.exports={
    getUser,
    getUserByID,
    register,
    putUser,
    deleteUser
}