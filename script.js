const camera = document.getElementById("camera");
const showBtn = document.getElementById("showCam");

async function showCamera(){
    await navigator.mediaDevices.getUserMedia({video: true})
        .then(stream =>{
            camera.srcObject = stream;
        })
        .catch(error =>{
            console.error("there is an error in accessing the camera");
        }

        )
}   

showBtn.addEventListener("click", () => showCamera());