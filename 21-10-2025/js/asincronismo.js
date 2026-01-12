const GeteData = (Error) => new Promise((resolve, reject) => {
    if(!Error) {
        setTimeout(() => {
            resolve({
                nombre: "Moisés",
                apellido: "Mejía"
            });
        }, 3000);
    } else {
        reject("No hay datos!!!");
    }
});