import jwt from 'jsonwebtoken';
import 'dotenv/config'; 

export const verifyToken = (req, res, next) => {
    // ចាប់យក header (ត្រូវប្រើ headers អក្សរតូច)
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.split(' ')[1];

        // // ឆែក Token ជាមួយ Secret Key
        jwt.verify(token, process.env.JWT_KEY, (err, user) => {
            if (err) {
                return res.status(403).json({ 
                    success: false, 
                    error: "Token មិនត្រឹមត្រូវ ឬហួសកំណត់!" 
                });
            }
            // រក្សាទុកព័ត៌មាន user ក្នុង request
            req.user = user;
        next(); 
        });
    } else {
        return res.status(401).json({ 
            success: false, 
            error: "សូម Login ជាមុនសិន (Missing Token)!" 
        });
    }
};