import axios from 'axios'

const commonApi=(url,method,data)=>{
    const config={
        url:url,
        method:method,
        data:data,
        headers:{'Content-type':'application/json'}
        
    }
    return axios(config)
}
export default commonApi