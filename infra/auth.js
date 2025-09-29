export const authenticateUser = async (username, password) => {
  return new Promise((resolve, reject) =>{
    setTimeout(()=>{
      if(username === '' || password ===''){
         reject({success: false, message: 'Usuário ou senha vazio!'})
      } else if(username === 'admin' && password === '123456'){
          resolve({success: true, name: 'Airton', email: 'airton@gmail.com'});
        }else{
          reject({success: false, message: 'Usuário ou senha inválidos!'})
        }
    }, 200)
  });
};