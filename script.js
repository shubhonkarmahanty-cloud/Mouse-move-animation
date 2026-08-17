const bodyEle = document.querySelector("body")

bodyEle.addEventListener("mousemove",(e)=>{
    let xCord = e.offsetX
    let yCord = e.offsetY

    // console.log(xCord,yCord)

    const spanEle = document.createElement("span")
    spanEle.style.left = `${xCord}px`
    spanEle.style.top = `${yCord}px`
    spanEle.innerHTML= "shubha"

    const size = Math.floor(Math.random()*80)

    spanEle.style.width = `${size}px`
    spanEle.style.height = `${size}px`



    bodyEle.appendChild(spanEle)

    setTimeout(()=>{
        spanEle.remove()
    },800)
})