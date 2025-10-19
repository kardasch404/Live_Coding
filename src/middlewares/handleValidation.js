export const validationReq = (schema) => (req, res, next) =>{
    const {error} = schema.validate(req.body);
    if (error)
        {
            return res.status(400).json({
                errors : error.details.map(detail => ({
                    message : detail.message , 
                    path : detail.path.join('.')

                }))
            })
        }

        next();

    }





















