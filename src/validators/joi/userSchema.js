import Joi from 'joi'


const userSchema = Joi.object({
    user : Joi.object({

       role : string('admin', 'user').required().message({
            'any.required' : 'the role is required ',
            'any.only' :  'the role most be the admoin or user '
       }) ,

       adminCode : Joi.object ({
        role : Joi.when({
            is: 'admin',
            then : Joi.string().required().message({
                'any.required' : 'admin role is required here'
            }),
            otherwise : Joi.forbidden()
        })
       }), 
       
       profil : Joi.object({
        fname : string().required(),
        lname : string().required(),
        email : email().required(),
        password : password().min(6).max(18)
       }),

       adresse : Joi.object({
            country : string().required(),
            postCode : Joi.when({
                is : 'Morocco',
                then: Joi.string().length(5).required().message({
                    'only.required' : 'the post code must be 5 caracter '
                }), 
                otherwise : Joi.forbidden()
            })
       })

       
       
    })

})
 

export default userSchema ; 