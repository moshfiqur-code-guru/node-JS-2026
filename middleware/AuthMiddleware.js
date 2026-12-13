 export const IsAuthenticated = (req, res, next) => {
    const isAuthenticated = true;
    if(!isAuthenticated){
        return res.status(401).json({message:"Unauthorized"});
    }
    next()
}
//export default IsAuthenticated
