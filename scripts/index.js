const toastTrigger = document.querySelectorAll('.liveToastBtn')
const toastLiveExample = document.getElementById('liveToast')

if (toastTrigger) {
    toastTrigger.forEach((ts)=>{


        const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastLiveExample)
        ts.addEventListener('click', () => {
            toastBootstrap.show()
        })
    })
}
const copytextbut1 = document.querySelector("#copytextbut1")
const copytext1 = document.querySelector("#copy-text-1")

copytextbut1.onclick=function(){
    copytext1.classList.remove("visually-hidden")
    setTimeout(()=>{copytext1.classList.add("visually-hidden")},3000)
}
const copytextbut2 = document.querySelector("#copytextbut2")
const copytext2 = document.querySelector("#copy-text-2")

copytextbut2.onclick=function(){
    copytext2.classList.remove("visually-hidden")
    setTimeout(()=>{copytext2.classList.add("visually-hidden")},3000)
}
const copytextbut3 = document.querySelector("#copytextbut3")
const copytext3 = document.querySelector("#copy-text-3")

copytextbut3.onclick=function(){
    copytext3.classList.remove("visually-hidden")
    setTimeout(()=>{copytext3.classList.add("visually-hidden")},3000)
}
const copytextbut4 = document.querySelector("#copytextbut4")
const copytext4 = document.querySelector("#copy-text-4")

copytextbut4.onclick=function(){
    copytext4.classList.remove("visually-hidden")
    setTimeout(()=>{copytext4.classList.add("visually-hidden")},3000)
}
const listtext=[copytext1,copytext2,copytext3,copytext4]
const removesave = document.querySelector("#removesave")
removesave.onclick=()=>{
    listtext.forEach((text)=>text.classList.add("visually-hidden"))
}