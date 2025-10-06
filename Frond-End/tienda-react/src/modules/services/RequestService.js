export default class RequestService{
  data = null;
  isPending = null;
  err = null;

  //PRTICIÓN ASYNCRONA FETCH
  async apiFetch (url,request){
    try {
      const res = await fetch(url,request);
      if(!res.ok){
        //OBJETO ERROR
        throw{
          err:true,
          status: res.status,
          statusText: !res.statusText
            ? 'Error en la petición'
            : res.statusText
        };
      }

      this.data = await res.json();
      this.isPending = false;
      this.err = {
        error:false
      };
    } catch (e) {
      console.log('Error en la petición',e);
      this.isPending = false;
      this.err = {
        error:false
      }
    }

    return {
      data : this.data,
      isPending : this.isPending,
      error : this.err
    }
  }

  //OPREACIÓNES DEL API
  request(data){
    return {
      "getAll" : () => {
        return {
          method : 'GET',
          headers : { 'Content-Type': 'application/json' }
        }
      },
      "add" : () => {
        return {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        };
      },
      "addFiles" : () => {
        return {
          method : 'POST',
          body : data
        }
      },
      "update" : () => {
        return {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          //body: JSON.stringify(form)
          body: JSON.stringify(data)
        };
      },
      "delete" : () => {
        return {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
        }
      },
      "getId" : () => {
        return{
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        }
      }
    }
  }

  // --- METODO PARA EL CONSUMO DE API´S ---
   //  --- PETICIÓNES REQUEST ---    
  Request = async (data,url,rest) => {
    let typeRequest = this.request(data)[rest]();
    let result = await this.apiFetch(url,typeRequest);
    return result;
  }
}