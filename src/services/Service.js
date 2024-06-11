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

    setCookie: function (name, value, days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        const expires = "expires=" + date.toUTCString();
        document.cookie = name + "=" + value + ";" + expires + ";path=/";
    },

    // getCookie: function (name) {
    //     const cookieName = name + "=";
    //     const decodedCookie = decodeURIComponent(document.cookie);
    //     const cookieArray = decodedCookie.split(';');
    //     for (let i = 0; i < cookieArray.length; i++) {
    //         let cookie = cookieArray[i];
    //         while (cookie.charAt(0) === ' ') {
    //             cookie = cookie.substring(1);
    //         }
    //         if (cookie.indexOf(cookieName) === 0) {
    //             return cookie.substring(cookieName.length, cookie.length);
    //         }
    //     }
    //     return "";
    // },

    getCookie: function (name) {
        const cookieName = name + "=";
        const decodedCookie = decodeURIComponent(document.cookie);
        const cookieArray = decodedCookie.split(';');
        for (let i = 0; i < cookieArray.length; i++) {
            let cookie = cookieArray[i].trim(); // Remove espaços extras
            if (cookie.indexOf(cookieName) == 0) {
                return cookie.substring(cookieName.length, cookie.length);
            }
        }
        return null;
    },

    deleteCookie: function (name) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    },

    delay: function (dl = 3000) {
        return new Promise(resolve => setTimeout(resolve, dl));
    },

}

module.exports = Service;