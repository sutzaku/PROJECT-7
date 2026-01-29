const errorHandler= (err, req, res, next)=>{
    console.error(err.massage)
        res.status(500).json({
            massage: 'terjadi kesalahan pada server',
            error: err.massage
        })
}

module.exports = errorHandler
