const Service = {
    getMyData: async function () {
        try {
            console.log('vim aqui')
            const token = this.getCookie('airbridgeUser')
            const OPTIONS = {
                // method: 'GET', // ou 'POST', 'PUT', 'DELETE', etc.
                // credentials: 'include', 
                // withCredentials: true,
                // crossorigin: true,
                // mode: 'no-cors',
                headers: {
                    "Authorization": token
                }
            }

            const response = await axiosInstance.get('/auth')
            console.log(response.data)
            return response.data
        } catch (error) {
            console.log(error)
            return error
        }
    },

    getCookie: function (name) {
        const nameEQ = name + "=";
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            let cookie = cookies[i].trim();
            if (cookie.indexOf(nameEQ) === 0) {
                return cookie.substring(nameEQ.length, cookie.length);
            }
        }
        return null;
    },

    generateHashDeCaracteres: function (size = 6) {
        // Definir os caracteres permitidos
        const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let hash = '';

        // Gerar a hash de 6 caracteres
        for (let i = 0; i < size; i++) {
            const randomIndex = Math.floor(Math.random() * caracteres.length);
            hash += caracteres[randomIndex];
        }

        return hash;
    },

    delay: function (dl = 3000) {
        return new Promise(resolve => setTimeout(resolve, dl));
    },
}

export default Service;